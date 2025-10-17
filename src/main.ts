import { Plugin } from 'obsidian';
import { GridCardView } from './grid-card-view';

export default class GridCardViewPlugin extends Plugin {
	async onload() {
		console.log('Loading Grid Card View plugin');

		this.registerBasesView('grid-card', {
			name: 'Grid Card View',
			icon: 'layout-grid',
			factory: (controller, containerEl) => new GridCardView(controller, containerEl),
			options: GridCardView.getViewOptions,
		});
	}

	onunload() {
		console.log('Unloading Grid Card View plugin');
	}
}
