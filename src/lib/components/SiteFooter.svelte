<script lang="ts">
	import { t } from '#lib/i18n/index.svelte.js';
</script>

<footer class="td-footer">
	<div class="td-container">
		<div class="td-footer-grid">
				<div class="td-footer-brand">
					<div class="td-footer-title">TrueDraft CAD</div>
					<p class="td-footer-desc">
						{t('footer.desc')}
					</p>
				</div>

						<div class="td-footer-col">
							<div class="td-footer-head">{t('footer.product')}</div>
							<a href="/studio">{t('footer.openStudio')}</a>
							<a href="/templates">{t('footer.floorPlanTemplates')}</a>
							<a href="/studio?template=craftsman-2br">{t('footer.craftsmanDemo')}</a>
							<a href="/studio?template=kitchen-remodel">{t('footer.kitchenDemo')}</a>
							<a href="/pricing">{t('footer.oneTimePricing')}</a>
								<div class="td-footer-head td-footer-subhead">{t('footer.compare')}</div>
								<a href="/roomsketcher-alternative">RoomSketcher Alternative</a>
								<a href="/chief-architect-alternative">Chief Architect Alternative</a>
								<a href="/floorplanner-alternative">Floorplanner Alternative</a>
								<a href="/sweet-home-3d-alternative">Sweet Home 3D Alternative</a>
								<a href="/sketchup-alternative">SketchUp Alternative</a>
								<a href="/autocad-floor-plan-alternative">AutoCAD LT Alternative</a>
								<a href="/planner-5d-alternative">Planner 5D Alternative</a>
								<a href="/magicplan-alternative">magicplan Alternative</a>
						</div>

				<div class="td-footer-col">
					<div class="td-footer-head">{t('footer.workflows')}</div>
					<a href="/free-blueprint-maker">Free Online Blueprint Maker</a>
					<a href="/3d-house-plan-maker">3D House Plan Maker</a>
						<a href="/sketch-to-cad">Sketch &amp; Photo to CAD</a>
						<a href="/floor-plan-to-dxf">AutoCAD .DXF Export</a>
						<a href="/pdf-floor-plan-to-dxf">PDF Floor Plan to .DXF</a>
						<a href="/free-dxf-floor-plan-editor">Free Online .DXF Editor</a>
					<a href="/two-story-house-plan-maker">2-Story House Plan Maker</a>
					<a href="/adu-floor-plan-maker">ADU Floor Plan Maker</a>
					<a href="/garage-conversion-adu-floor-plan">Garage Conversion ADU</a>
					<a href="/home-addition-floor-plan-maker">Home Addition Plan Maker</a>
					<a href="/tiny-house-floor-plan-maker">Tiny House Plan Maker</a>
					<a href="/barndominium-floor-plan-maker">Barndominium Plan Maker</a>
				<a href="/basement-floor-plan-maker">Finished Basement Maker</a>
				<a href="/garage-floor-plan-maker">Detached Garage Maker</a>
				<a href="/kitchen-floor-plan-maker">Kitchen Remodel Maker</a>
				<a href="/bathroom-floor-plan-maker">Bathroom Floor Plan Maker</a>
				<a href="/duplex-floor-plan-maker">Duplex Floor Plan Maker</a>
				<a href="/office-floor-plan-maker">Small Office Plan Maker</a>
					<a href="/blueprint-to-3d">2D Blueprint to 3D</a>
					<a href="/floor-plan-to-stl">Floor Plan to 3D Print .STL</a>
					<a href="/material-takeoff-calculator">Material Takeoff Calculator</a>
					<a href="/floor-plan-software-no-subscription">No-Subscription CAD</a>
					<a href="/floor-plan-software-for-mac">Floor Plan Software for Mac</a>
				</div>

			<div class="td-footer-col">
				<div class="td-footer-head">{t('footer.transparency')}</div>
				<a href="/about">{t('footer.about')}</a>
				<a href="/open-source">{t('footer.openSource')}</a>
				<a href="/refunds">{t('footer.refundGuarantee')}</a>
				<a href="/account">{t('footer.accountKeys')}</a>
				<a href="/legal">{t('footer.legal')}</a>
			</div>

			<div class="td-footer-col">
				<div class="td-footer-head">{t('footer.support')}</div>
				<a href="mailto:anders@truedraftcad.com">anders@truedraftcad.com</a>
				<a href="tel:+12563776675">+1 (256) 377-6675</a>
				<span class="td-footer-note">{t('footer.supportRegion')}</span>
			</div>
		</div>

		<div class="td-footer-bottom">
			<p class="td-disclaimer">
				<strong>{t('footer.disclaimerTitle')}</strong> {t('footer.disclaimerBody')}
			</p>
			<div class="td-copyright mono">{t('footer.copyright')}</div>
		</div>
	</div>
</footer>

<style>
	.td-footer {
		background: var(--td-surface);
		border-top: 1px solid var(--td-line);
		padding: 48px 0 36px;
		color: var(--td-ink-secondary);
		font-size: 13.5px;
	}

	.td-footer-grid {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
		gap: 28px;
		padding-bottom: 32px;
		border-bottom: 1px solid var(--td-line);
	}

	.td-footer-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 16px;
		color: var(--td-ink);
		margin-bottom: 8px;
	}

	.td-footer-desc {
		margin: 0;
		max-width: 380px;
		line-height: 1.55;
	}

	.td-footer-col {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

		.td-footer-head {
			font-weight: 600;
			color: var(--td-ink);
			margin-bottom: 4px;
			font-size: 13px;
		}

		.td-footer-subhead {
			margin-top: 12px;
		}

	.td-footer-col a:hover {
		color: var(--td-accent);
	}

	.td-footer-note {
		font-size: 12.5px;
		color: var(--td-ink-muted);
	}

	.td-footer-bottom {
		padding-top: 24px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.td-disclaimer {
		margin: 0;
		font-size: 12.5px;
		line-height: 1.55;
		color: var(--td-ink-muted);
	}

	.td-copyright {
		font-size: 12px;
		color: var(--td-ink-muted);
	}

	@media (max-width: 960px) {
		.td-footer-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (max-width: 520px) {
		.td-footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
