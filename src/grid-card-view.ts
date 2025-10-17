import {
	BasesEntry,
	BasesPropertyId,
	BasesView,
	QueryController,
	ViewOption,
	setIcon,
	Value,
} from 'obsidian';

const GridCardViewType = 'grid-card';

interface CardData {
	entry: BasesEntry;
	element: HTMLElement;
}

export class GridCardView extends BasesView {
	type = GridCardViewType;
	scrollEl: HTMLElement;
	containerEl: HTMLElement;
	cardsContainerEl: HTMLElement;

	private cards: CardData[] = [];
	private cardWidth: number = 300;
	private cardHeight: number = 200;
	private displayProperties: BasesPropertyId[] = [];
	private titleProperty: BasesPropertyId | null = null;
	private usePropertyGrid: boolean = false;

	constructor(controller: QueryController, scrollEl: HTMLElement) {
		super(controller);
		this.scrollEl = scrollEl;

		// Create container structure
		this.containerEl = scrollEl.createDiv({ cls: 'grid-card-view-container' });
		this.cardsContainerEl = this.containerEl.createDiv({ cls: 'grid-card-view-cards' });
	}

	static getViewOptions(): ViewOption[] {
		return [
			{
				displayName: 'Card dimensions',
				type: 'group',
				items: [
					{
						displayName: 'Card width (px)',
						type: 'slider',
						key: 'cardWidth',
						min: 150,
						max: 800,
						step: 10,
						default: 300,
					},
					{
						displayName: 'Card height (px)',
						type: 'slider',
						key: 'cardHeight',
						min: 100,
						max: 600,
						step: 10,
						default: 200,
					},
				],
			},
			{
				displayName: 'Content',
				type: 'group',
				items: [
					{
						displayName: 'Title property',
						type: 'property',
						key: 'titleProperty',
						placeholder: 'Select property for card title',
					},
					{
						displayName: 'Use grid layout for properties',
						type: 'toggle',
						key: 'usePropertyGrid',
					},
				],
			},
		];
	}

	onload(): void {
		// Initial configuration load
		this.loadConfig();
		this.render();
	}

	onunload(): void {
		this.cleanup();
	}

	onDataUpdated(): void {
		this.loadConfig();
		this.render();
	}

	onResize(): void {
		// Handle resize if needed
	}

	focus(): void {
		this.containerEl.focus();
	}

	private loadConfig(): void {
		// Load card dimensions
		this.cardWidth = this.getNumericConfig('cardWidth', 300, 150, 800);
		this.cardHeight = this.getNumericConfig('cardHeight', 200, 100, 600);

		// Load title property
		this.titleProperty = this.config ? this.config.getAsPropertyId('titleProperty') : null;

		// Load property grid toggle
		if (this.config) {
			const gridValue = this.config.get('usePropertyGrid');
			this.usePropertyGrid = gridValue === true;
		}

		// Default to all properties
		if (this.data && this.data.properties) {
			this.displayProperties = this.data.properties;
		}

		// Update CSS variables
		this.containerEl.style.setProperty('--card-width', `${this.cardWidth}px`);
		this.containerEl.style.setProperty('--card-height', `${this.cardHeight}px`);
	}

	private getNumericConfig(key: string, defaultValue: number, min: number, max: number): number {
		if (!this.config) return defaultValue;

		const value = this.config.get(key);
		if (typeof value === 'number') {
			return Math.max(min, Math.min(max, value));
		}
		return defaultValue;
	}

	private cleanup(): void {
		// Clean up all card elements
		this.cards.forEach(card => {
			card.element.remove();
		});
		this.cards = [];
	}

	private render(): void {
		// Clear existing cards
		this.cleanup();
		this.cardsContainerEl.empty();

		// Check if data is available
		if (!this.data || !this.data.data) {
			return;
		}

		// Render each entry as a card
		for (const entry of this.data.data) {
			const cardEl = this.createCard(entry);
			this.cardsContainerEl.appendChild(cardEl);
			this.cards.push({ entry, element: cardEl });
		}
	}

	private createCard(entry: BasesEntry): HTMLElement {
		const cardEl = createDiv({ cls: 'grid-card' });

		// Card header with file name/link
		const headerEl = cardEl.createDiv({ cls: 'grid-card-header' });
		const titleEl = headerEl.createDiv({ cls: 'grid-card-title' });

		// Determine which property to use for title
		const titleProp = this.titleProperty || (this.data.properties.length > 0 ? this.data.properties[0] : null);
		if (titleProp) {
			const value = entry.getValue(titleProp);
			if (value) {
				// Create a clickable link that opens the file
				const titleLinkEl = titleEl.createEl('a', {
					href: entry.file.path,
					cls: 'internal-link'
				});
				value.renderTo(titleLinkEl, this.app.renderContext);
			}
		}

		// Card body with scrollable content
		const bodyEl = cardEl.createDiv({ cls: 'grid-card-body' });
		const contentEl = bodyEl.createDiv({
			cls: this.usePropertyGrid ? 'grid-card-content grid-card-content-grid' : 'grid-card-content'
		});

		// Render properties (skip the title property)
		for (const prop of this.displayProperties) {
			// Skip the property used as title
			if (titleProp && prop === titleProp) continue;

			const propEl = contentEl.createDiv({ cls: 'grid-card-property' });
			const labelEl = propEl.createDiv({ cls: 'grid-card-property-label' });
			labelEl.textContent = this.config.getDisplayName(prop);

			const valueEl = propEl.createDiv({ cls: 'grid-card-property-value' });

			const value = entry.getValue(prop);
			if (value && value.isTruthy()) {
				// Render the value if it exists
				value.renderTo(valueEl, this.app.renderContext);
			} else {
				// Show empty placeholder
				valueEl.textContent = '—';
				valueEl.addClass('grid-card-property-value-empty');
			}
		}

		// Add card actions
		const actionsEl = cardEl.createDiv({ cls: 'grid-card-actions' });
		const openBtn = actionsEl.createEl('button', { cls: 'grid-card-action-btn' });
		setIcon(openBtn, 'external-link');
		openBtn.title = 'Open file';
		openBtn.addEventListener('click', () => {
			if (entry.file) {
				this.app.workspace.openLinkText('', entry.file.path, false);
			}
		});

		return cardEl;
	}

}
