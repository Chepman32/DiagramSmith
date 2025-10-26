import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, children} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class Diagram extends Model {
  static table = 'diagrams';

  static associations: Associations = {
    diagram_nodes: {type: 'has_many', foreignKey: 'diagram_id'},
    diagram_connections: {type: 'has_many', foreignKey: 'diagram_id'},
    exports: {type: 'has_many', foreignKey: 'diagram_id'},
  };

  @field('title') title!: string;
  @field('description') description?: string;
  @field('diagram_type') diagramType!: string;
  @field('thumbnail_uri') thumbnailUri?: string;
  @field('canvas_data') canvasData!: string;
  @field('is_favorite') isFavorite!: boolean;
  @field('is_archived') isArchived!: boolean;
  @field('tags') tags!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('diagram_nodes') nodes: any;
  @children('diagram_connections') connections: any;
  @children('exports') exports: any;

  // Helper methods
  get parsedTags(): string[] {
    try {
      return JSON.parse(this.tags);
    } catch {
      return [];
    }
  }

  get parsedCanvasData(): any {
    try {
      return JSON.parse(this.canvasData);
    } catch {
      return {};
    }
  }
}
