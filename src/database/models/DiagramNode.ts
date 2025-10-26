import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, relation} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class DiagramNode extends Model {
  static table = 'diagram_nodes';

  static associations: Associations = {
    diagrams: {type: 'belongs_to', key: 'diagram_id'},
  };

  @field('diagram_id') diagramId!: string;
  @field('node_type') nodeType!: string;
  @field('label') label!: string;
  @field('position_x') positionX!: number;
  @field('position_y') positionY!: number;
  @field('width') width!: number;
  @field('height') height!: number;
  @field('rotation') rotation!: number;
  @field('fill_color') fillColor!: string;
  @field('stroke_color') strokeColor!: string;
  @field('stroke_width') strokeWidth!: number;
  @field('opacity') opacity!: number;
  @field('z_index') zIndex!: number;
  @field('metadata') metadata!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('diagrams', 'diagram_id') diagram: any;

  get parsedMetadata(): any {
    try {
      return JSON.parse(this.metadata);
    } catch {
      return {};
    }
  }
}
