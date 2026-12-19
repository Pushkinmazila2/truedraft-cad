import { pointToSegment, wallLength } from './geometry.js';
import type { Fixture, Opening, Point2D, Wall } from './types.js';

export interface OpeningDistanceGuide {
	p1: Point2D;
	p2: Point2D;
	distM: number;
	offsetM: number;
}

export interface FixtureDistanceGuide {
	p1: Point2D;
	p2: Point2D;
	distM: number;
}

const MIN_GUIDE_DIST_M = 0.005;

/**
 * Computes temporary dimension lines from an opening's edges to the nearest
 * wall ends or neighboring openings along the same wall.
 */
export function computeOpeningWallDistances(
	wall: Wall,
	op: Opening,
	allOpenings: Opening[]
): OpeningDistanceGuide[] {
	const len = wallLength(wall);
	if (len < 1e-6) return [];

	const ux = (wall.x2 - wall.x1) / len;
	const uy = (wall.y2 - wall.y1) / len;

	const centerS = op.t * len;
	const startS = Math.max(0, centerS - op.width / 2);
	const endS = Math.min(len, centerS + op.width / 2);

	let prevBound = 0;
	let nextBound = len;

	for (const other of allOpenings) {
		if (other.wallId !== wall.id || other.id === op.id) continue;
		const oCenter = other.t * len;
		const oStart = Math.max(0, oCenter - other.width / 2);
		const oEnd = Math.min(len, oCenter + other.width / 2);

		if (oEnd <= startS + 1e-4 && oEnd > prevBound) {
			prevBound = oEnd;
		}
		if (oStart >= endS - 1e-4 && oStart < nextBound) {
			nextBound = oStart;
		}
	}

	const ptAt = (s: number): Point2D => ({
		x: wall.x1 + ux * s,
		y: wall.y1 + uy * s
	});

	// Place dimensions on the opposite side of door swing to avoid overlapping the arc.
	const side = op.kind.startsWith('door_') ? -op.swingSide : 1;
	const offsetM = side * (wall.thickness / 2 + 0.32);

	const guides: OpeningDistanceGuide[] = [];
	const leftDist = startS - prevBound;
	if (leftDist > MIN_GUIDE_DIST_M) {
		guides.push({
			p1: ptAt(prevBound),
			p2: ptAt(startS),
			distM: leftDist,
			offsetM
		});
	}

	const rightDist = nextBound - endS;
	if (rightDist > MIN_GUIDE_DIST_M) {
		guides.push({
			p1: ptAt(endS),
			p2: ptAt(nextBound),
			distM: rightDist,
			offsetM
		});
	}

	return guides;
}

/**
 * Computes clear distances from a fixture's rotated bounding box to the nearest
 * wall faces in the 4 cardinal directions (with a closest-wall fallback).
 */
export function computeFixtureWallDistances(
	fx: Fixture,
	walls: Wall[]
): FixtureDistanceGuide[] {
	if (walls.length === 0) return [];

	const rad = (fx.rotationDeg * Math.PI) / 180;
	const cos = Math.cos(rad);
	const sin = Math.sin(rad);
	const hw = fx.width / 2;
	const hd = fx.depth / 2;
	const extX = Math.abs(hw * cos) + Math.abs(hd * sin);
	const extY = Math.abs(hw * sin) + Math.abs(hd * cos);

	const dirs: Array<{ dx: number; dy: number; edgeOffset: number }> = [
		{ dx: 1, dy: 0, edgeOffset: extX },
		{ dx: -1, dy: 0, edgeOffset: extX },
		{ dx: 0, dy: 1, edgeOffset: extY },
		{ dx: 0, dy: -1, edgeOffset: extY }
	];

	const guides: FixtureDistanceGuide[] = [];

	for (const dir of dirs) {
		let bestDist = Infinity;

		for (const w of walls) {
			const vx = w.x2 - w.x1;
			const vy = w.y2 - w.y1;
			const vLen = Math.hypot(vx, vy);
			if (vLen < 1e-6) continue;

			const denom = dir.dx * vy - dir.dy * vx;
			if (Math.abs(denom) < 1e-8) continue;

			const qpx = w.x1 - fx.x;
			const qpy = w.y1 - fx.y;
			const t = (qpx * vy - qpy * vx) / denom;
			const u = (qpx * dir.dy - qpy * dir.dx) / denom;

			if (t <= 0 || u < -1e-6 || u > 1 + 1e-6) continue;

			const sinTheta = Math.abs(denom) / vLen;
			const halfWallAlongRay = (w.thickness / 2) / Math.max(0.25, sinTheta);
			const clearDist = t - halfWallAlongRay - dir.edgeOffset;

			if (clearDist >= MIN_GUIDE_DIST_M && clearDist < bestDist) {
				bestDist = clearDist;
			}
		}

		if (bestDist < Infinity) {
			guides.push({
				p1: {
					x: fx.x + dir.dx * dir.edgeOffset,
					y: fx.y + dir.dy * dir.edgeOffset
				},
				p2: {
					x: fx.x + dir.dx * (dir.edgeOffset + bestDist),
					y: fx.y + dir.dy * (dir.edgeOffset + bestDist)
				},
				distM: bestDist
			});
		}
	}

	if (guides.length > 0) return guides;

	// Fallback for angled/open-plan walls when no cardinal ray intersects a wall.
	let nearest: { closest: Point2D; dist: number; wall: Wall } | null = null;
	for (const w of walls) {
		const res = pointToSegment({ x: fx.x, y: fx.y }, { x: w.x1, y: w.y1 }, { x: w.x2, y: w.y2 });
		if (!nearest || res.dist < nearest.dist) {
			nearest = { closest: res.closest, dist: res.dist, wall: w };
		}
	}

	if (!nearest || nearest.dist < 1e-6) return [];

	const nx = (nearest.closest.x - fx.x) / nearest.dist;
	const ny = (nearest.closest.y - fx.y) / nearest.dist;
	// Project fixture half-extents onto the direction to the nearest wall.
	const projLocalX = Math.abs(nx * cos + ny * sin) * hw;
	const projLocalY = Math.abs(-nx * sin + ny * cos) * hd;
	const edgeOffset = projLocalX + projLocalY;
	const clearDist = nearest.dist - nearest.wall.thickness / 2 - edgeOffset;

	if (clearDist < MIN_GUIDE_DIST_M) return [];

	return [
		{
			p1: { x: fx.x + nx * edgeOffset, y: fx.y + ny * edgeOffset },
			p2: {
				x: fx.x + nx * (edgeOffset + clearDist),
				y: fx.y + ny * (edgeOffset + clearDist)
			},
			distM: clearDist
		}
	];
}
