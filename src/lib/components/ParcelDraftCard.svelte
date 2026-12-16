<script lang="ts">
	export type ParcelDraftVariant = 'adu' | 'garage' | 'shed' | 'addition' | 'general';

	interface Props {
		variant?: ParcelDraftVariant;
	}

	let { variant = 'general' }: Props = $props();

	interface VariantConfig {
		heading: string;
		lead: string;
		ctaLabel: string;
		href: string;
		structureLabel: string;
		secondaryHref?: string;
		secondaryLabel?: string;
	}

	const CONFIGS: Record<ParcelDraftVariant, VariantConfig> = {
		adu: {
			heading: 'Need the Exterior Lot & Setback Site Plan (SP-1.0) to Pair With Your ADU Floor Plan?',
			lead: 'TrueDraft CAD drafts your interior ADU layout, room dimensions, and door/window schedules. For the matching exterior site plan showing property boundaries, existing home footprint, driveway, and rear/side yard setbacks for building permits and HOA Design Review (ARC / ARB), our partner ParcelDraft builds non-certified scaled site plans from aerial and GIS data with a live address preview right at the top.',
			ctaLabel: 'Preview Your ADU Site Plan on ParcelDraft →',
			href: 'https://www.parceldraft.com/projects/accessory-dwelling-unit-adu-site-plan?utm_source=partner&utm_campaign=truedraftcad',
			structureLabel: 'PROPOSED ADU'
		},
		garage: {
			heading: 'Need the Exterior Property-Line & Setback Site Plan for Your Garage or Shed?',
			lead: 'TrueDraft CAD covers your interior bay layout, workbench clearances, and wall dimensions. To pair it with an exterior lot plan showing parcel boundaries, driveway approach, and side/rear setbacks for building permits or HOA Design Review (ARC / ARB), our partner ParcelDraft generates non-certified scaled site plans from aerial and GIS data with a live address preview.',
			ctaLabel: 'Preview Your Garage Site Plan on ParcelDraft →',
			href: 'https://www.parceldraft.com/projects/garage-adu-site-plan?utm_source=partner&utm_campaign=truedraftcad',
			structureLabel: 'NEW GARAGE',
			secondaryHref:
				'https://www.parceldraft.com/projects/shed-site-plan?utm_source=partner&utm_campaign=truedraftcad',
			secondaryLabel: 'Planning a detached shed instead? Shed site plan guide →'
		},
		shed: {
			heading: 'Need an Exterior Property-Line & Setback Site Plan for Your Shed?',
			lead: 'Once your interior layout is drafted in TrueDraft CAD, our partner ParcelDraft generates non-certified scaled exterior site plans from aerial and GIS data showing property lines, existing structures, and setbacks for building permits and HOA Design Review (ARC / ARB).',
			ctaLabel: 'Preview Your Shed Site Plan on ParcelDraft →',
			href: 'https://www.parceldraft.com/projects/shed-site-plan?utm_source=partner&utm_campaign=truedraftcad',
			structureLabel: 'NEW SHED'
		},
		addition: {
			heading: 'Need the Exterior Lot & Setback Site Plan to Pair With Your Home Addition?',
			lead: 'TrueDraft CAD handles your interior addition floor plan, tie-in dimensions, and schedules. For the companion exterior site plan showing parcel lines, existing footprint, lot coverage, and setbacks for building permits and HOA Design Review (ARC / ARB), our partner ParcelDraft builds non-certified scaled site plans from aerial and GIS data with a live address preview.',
			ctaLabel: 'Preview Your Addition Site Plan on ParcelDraft →',
			href: 'https://www.parceldraft.com/projects/home-addition-site-plan?utm_source=partner&utm_campaign=truedraftcad',
			structureLabel: 'ADDITION'
		},
		general: {
			heading: 'Need an Exterior Lot & Setback Site Plan (SP-1.0) Alongside Your Floor Plan?',
			lead: 'TrueDraft CAD drafts interior floor plans, schedules, and 3D cutaways. When your project also calls for an exterior lot plan showing property boundaries, existing structures, driveways, and setbacks for building permits or HOA Design Review (ARC / ARB), our partner ParcelDraft creates non-certified scaled site plans from aerial and GIS data with an instant address preview.',
			ctaLabel: 'Preview Your Site Plan on ParcelDraft →',
			href: 'https://www.parceldraft.com/?utm_source=partner&utm_campaign=truedraftcad',
			structureLabel: 'PROPOSED'
		}
	};

	const cfg = $derived(CONFIGS[variant]);
</script>

<section class="parcel-section" aria-label="Companion exterior site plan partner">
	<div class="parcel-card">
		<div class="parcel-diagram" aria-hidden="true">
			<svg viewBox="0 0 260 184" width="260" height="184" fill="none">
				<rect x="0.5" y="0.5" width="259" height="183" rx="3" fill="#f7f9fc" stroke="#d5dfeb" />
				<!-- Parcel boundary -->
				<rect
					x="22"
					y="18"
					width="216"
					height="136"
					stroke="#0f172a"
					stroke-width="1.6"
					stroke-dasharray="10 3 2 3"
				/>
				<!-- Setback envelope -->
				<rect
					x="36"
					y="32"
					width="188"
					height="108"
					stroke="#1f5ea8"
					stroke-width="1"
					stroke-dasharray="4 3"
					opacity="0.7"
				/>
				<!-- Existing house footprint -->
				<rect x="46" y="76" width="84" height="54" fill="#e5edf7" stroke="#0f172a" stroke-width="1.3" />
				<text x="88" y="106" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8.5" fill="#1e293b">
					EXISTING HOUSE
				</text>
				<!-- Driveway -->
				<rect x="46" y="130" width="24" height="24" fill="#edf2f7" stroke="#94a3b8" stroke-width="0.9" />
				<!-- Proposed structure -->
				<rect x="150" y="42" width="64" height="44" fill="#dbeafe" stroke="#1f5ea8" stroke-width="1.5" />
				<text x="182" y="67" text-anchor="middle" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#1e3a8a">
					{cfg.structureLabel}
				</text>
				<!-- Setback callout dimensions -->
				<line x1="182" y1="18" x2="182" y2="42" stroke="#1f5ea8" stroke-width="1" />
				<text x="187" y="33" font-family="ui-monospace, monospace" font-size="8" fill="#1f5ea8">10'-0"</text>
				<line x1="214" y1="64" x2="238" y2="64" stroke="#1f5ea8" stroke-width="1" />
				<text x="217" y="59" font-family="ui-monospace, monospace" font-size="7.5" fill="#1f5ea8">5'-0"</text>
				<!-- Sheet tag -->
				<text x="22" y="170" font-family="ui-monospace, monospace" font-size="8" fill="#475569">
					SP-1.0 · SCALED SITE PLAN · AERIAL / GIS
				</text>
			</svg>
		</div>

		<div class="parcel-copy">
			<h2>{cfg.heading}</h2>
			<p>{cfg.lead}</p>
			<p class="parcel-offer">
				Enter code <strong>TRUEDRAFT10</strong> at Stripe Checkout for 10% off —
				<strong>$26.10</strong> (reg. $29) for Instant Self-Serve 11&times;17 + 24&times;36 PDF + AutoCAD DXF,
				or <strong>$71.10</strong> (reg. $79) for 1-Hour Drafter-Polished with 60-day revisions.
				<span class="parcel-disclaimer">
					Non-certified site plan from aerial and GIS data; not a licensed land survey or stamped engineering drawing.
				</span>
			</p>
			<div class="parcel-actions">
				<a href={cfg.href} target="_blank" rel="noopener noreferrer" class="btn">
					{cfg.ctaLabel}
				</a>
				<span class="parcel-disclosure">Partner link · Referral partnership</span>
			</div>
			{#if cfg.secondaryHref && cfg.secondaryLabel}
				<a
					href={cfg.secondaryHref}
					target="_blank"
					rel="noopener noreferrer"
					class="parcel-secondary-link"
				>
					{cfg.secondaryLabel}
				</a>
			{/if}
		</div>
	</div>
</section>

<style>
	.parcel-section {
		margin-top: 44px;
	}

	.parcel-card {
		display: grid;
		grid-template-columns: 260px minmax(0, 1fr);
		gap: 24px;
		align-items: center;
		padding: 22px 24px;
		background: var(--td-surface);
		border: 1px solid var(--td-line);
		border-radius: var(--radius-md);
	}

	.parcel-diagram {
		display: flex;
		justify-content: center;
	}

	.parcel-diagram svg {
		width: 100%;
		height: auto;
		max-width: 260px;
		display: block;
	}

	.parcel-copy h2 {
		font-size: 19px;
		line-height: 1.3;
		margin: 0 0 8px;
		color: var(--td-ink);
	}

	.parcel-copy p {
		margin: 0 0 10px;
		font-size: 14px;
		line-height: 1.55;
		color: var(--td-ink-secondary);
	}

	.parcel-offer {
		font-size: 13.5px;
	}

	.parcel-disclaimer {
		display: block;
		margin-top: 6px;
		font-size: 12px;
		color: var(--td-ink-muted);
	}

	.parcel-actions {
		display: flex;
		align-items: center;
		gap: 14px;
		flex-wrap: wrap;
		margin-top: 14px;
	}

	.parcel-disclosure {
		font-size: 12px;
		color: var(--td-ink-muted);
	}

	.parcel-secondary-link {
		display: inline-block;
		margin-top: 10px;
		font-size: 12.5px;
		font-weight: 500;
		color: var(--td-accent);
		text-decoration: none;
	}

	.parcel-secondary-link:hover {
		text-decoration: underline;
	}

	@media (max-width: 780px) {
		.parcel-card {
			grid-template-columns: 1fr;
			padding: 18px;
		}
	}
</style>
