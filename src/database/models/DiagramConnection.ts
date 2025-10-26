import {Model} from '@nozbe/watermelondb';
import {field, date, readonly, relation} from '@nozbe/watermelondb/decorators';
import {Associations} from '@nozbe/watermelondb/Model';

export default class DiagramConnection extends Model {
  static table = 'diagram_connections';

  static associations: Associations = {
    diagrams: {type: 'belongs_to', key: 'diagram_id'},
  };

  @field('diagram_id') diagramId!: string;
  @field('source_node_id') sourceNodeId!: string;
  @field('target_node_id') targetNodeId!: string;
  @field('connection_type') connectionType!: string;
  @field('arrow_start') arrowStart?: string;
  @field('arrow_end') arrowEnd?: string;
  @field('label') label?: string;
  @field('stroke_color') strokeColor!: string;
  @field('stroke_width') strokeWidth!: number;
  @field('stroke_style') strokeStyle!: string;
  @field('path_data') pathData!: string;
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

  get parsedPathData(): any {
    try {
      return JSON.parse(this.pathData);
    } catch {
      return this.pathData;
    }
  }
}
