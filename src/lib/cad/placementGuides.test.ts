import { describe, expect, it } from 'vitest';
import { computeFixtureWallDistances, computeOpeningWallDistances } from './placementGuides.js';
import type { Fixture, Opening, Wall } from './types.js';

function makeWall(id: string, x1: number, y1: number, x2: number, y2: number, thickness = 0.2): Wall {
	return {
		id,
		x1,
		y1,
		x2,
		y2,
		thickness,
		height: 2.7,
		exterior: true,
		material: 'drywall'
	};
}

function makeOpening(id: string, wallId: string, t: number, width = 1.0): Opening {
	return {
		id,
		wallId,
		kind: 'door_single',
		t,
		width,
		height: 2.0,
		sillHeight: 0,
		swingDir: 1,
		swingSide: 1
	};
}

function makeFixture(x: number, y: number, width = 1.0, depth = 0.6, rotationDeg = 0): Fixture {
	return {
		id: 'fx1',
		symbolId: 'sofa_2seat',
		x,
		y,
		width,
		depth,
		height: 0.8,
		rotationDeg
	};
}

describe('computeOpeningWallDistances', () => {
	it('computes distances from opening edges to both wall ends', () => {
		const wall = makeWall('w1', 0, 0, 5, 0);
		const op = makeOpening('op1', 'w1', 0.4, 1.0); // center at 2.0m, edges at 1.5m and 2.5m
		const guides = computeOpeningWallDistances(wall, op, [op]);
		expect(guides).toHaveLength(2);
		expect(guides[0].distM).toBeCloseTo(1.5, 5);
		expect(guides[1].distM).toBeCloseTo(2.5, 5);
	});

	it('measures to neighboring openings on the same wall instead of wall ends', () => {
		const wall = makeWall('w1', 0, 0, 6, 0);
		const op1 = makeOpening('op1', 'w1', 0.25, 1.0); // [1.0, 2.0]
		const op2 = makeOpening('op2', 'w1', 0.75, 1.0); // [4.0, 5.0]
		const guides = computeOpeningWallDistances(wall, op2, [op1, op2]);
		expect(guides).toHaveLength(2);
		expect(guides[0].distM).toBeCloseTo(2.0, 5); // from op1 end (2.0) to op2 start (4.0)
		expect(guides[1].distM).toBeCloseTo(1.0, 5); // from op2 end (5.0) to wall end (6.0)
	});
});

describe('computeFixtureWallDistances', () => {
	it('computes clear distances from fixture edges to surrounding inner wall faces', () => {
		const walls = [
			makeWall('top', 0, 0, 6, 0, 0.2),
			makeWall('right', 6, 0, 6, 4, 0.2),
			makeWall('bottom', 6, 4, 0, 4, 0.2),
			makeWall('left', 0, 4, 0, 0, 0.2)
		];
		// Fixture at (3, 2), width 1.0 (x: 2.5..3.5), depth 0.6 (y: 1.7..2.3)
		// Inner wall faces at x=0.1, x=5.9, y=0.1, y=3.9
		const fx = makeFixture(3, 2, 1.0, 0.6, 0);
		const guides = computeFixtureWallDistances(fx, walls);
		expect(guides).toHaveLength(4);
		const dists = guides.map((g) => Number(g.distM.toFixed(4))).sort((a, b) => a - b);
		expect(dists).toEqual([1.6, 1.6, 2.4, 2.4]);
	});

	it('accounts for 90-degree fixture rotation', () => {
		const walls = [
			makeWall('left', 0, 0, 0, 4, 0.2),
			makeWall('right', 4, 0, 4, 4, 0.2)
		];
		// Rotated 90 deg: width 2.0 along Y, depth 1.0 along X -> x extent is +-0.5
		const fx = makeFixture(2, 2, 2.0, 1.0, 90);
		const guides = computeFixtureWallDistances(fx, walls);
		expect(guides).toHaveLength(2);
		expect(guides[0].distM).toBeCloseTo(1.4, 5); // 2 - 0.5 - 0.1
		expect(guides[1].distM).toBeCloseTo(1.4, 5);
	});

	it('falls back to nearest wall when no cardinal ray hits', () => {
		const walls = [makeWall('angled', 2, 0, 4, 2, 0.2)];
		const fx = makeFixture(1, 3, 0.6, 0.6, 0);
		const guides = computeFixtureWallDistances(fx, walls);
		expect(guides).toHaveLength(1);
		expect(guides[0].distM).toBeGreaterThan(0);
	});
});
