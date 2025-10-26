import {appSchema, tableSchema} from '@nozbe/watermelondb';

/**
 * Database Schema for DiagramSmith
 * Offline-first local storage using WatermelonDB
 */

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'diagrams',
      columns: [
        {name: 'title', type: 'string'},
        {name: 'description', type: 'string', isOptional: true},
        {name: 'diagram_type', type: 'string'}, // flowchart, uml, bpmn, etc.
        {name: 'thumbnail_uri', type: 'string', isOptional: true},
        {name: 'canvas_data', type: 'string'}, // JSON stringified canvas state
        {name: 'is_favorite', type: 'boolean'},
        {name: 'is_archived', type: 'boolean'},
        {name: 'tags', type: 'string'}, // JSON array of tags
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'diagram_nodes',
      columns: [
        {name: 'diagram_id', type: 'string', isIndexed: true},
        {name: 'node_type', type: 'string'}, // rectangle, circle, diamond, etc.
        {name: 'label', type: 'string'},
        {name: 'position_x', type: 'number'},
        {name: 'position_y', type: 'number'},
        {name: 'width', type: 'number'},
        {name: 'height', type: 'number'},
        {name: 'rotation', type: 'number'},
        {name: 'fill_color', type: 'string'},
        {name: 'stroke_color', type: 'string'},
        {name: 'stroke_width', type: 'number'},
        {name: 'opacity', type: 'number'},
        {name: 'z_index', type: 'number'},
        {name: 'metadata', type: 'string'}, // JSON for additional properties
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'diagram_connections',
      columns: [
        {name: 'diagram_id', type: 'string', isIndexed: true},
        {name: 'source_node_id', type: 'string', isIndexed: true},
        {name: 'target_node_id', type: 'string', isIndexed: true},
        {name: 'connection_type', type: 'string'}, // straight, curved, orthogonal
        {name: 'arrow_start', type: 'string', isOptional: true},
        {name: 'arrow_end', type: 'string', isOptional: true},
        {name: 'label', type: 'string', isOptional: true},
        {name: 'stroke_color', type: 'string'},
        {name: 'stroke_width', type: 'number'},
        {name: 'stroke_style', type: 'string'}, // solid, dashed, dotted
        {name: 'path_data', type: 'string'}, // SVG path or control points
        {name: 'metadata', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'templates',
      columns: [
        {name: 'title', type: 'string'},
        {name: 'description', type: 'string', isOptional: true},
        {name: 'category', type: 'string'},
        {name: 'thumbnail_uri', type: 'string', isOptional: true},
        {name: 'template_data', type: 'string'}, // JSON of nodes and connections
        {name: 'is_premium', type: 'boolean'},
        {name: 'is_builtin', type: 'boolean'},
        {name: 'usage_count', type: 'number'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'exports',
      columns: [
        {name: 'diagram_id', type: 'string', isIndexed: true},
        {name: 'export_format', type: 'string'}, // pdf, png, svg, json, markdown
        {name: 'file_uri', type: 'string'},
        {name: 'file_size', type: 'number'},
        {name: 'created_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'app_settings',
      columns: [
        {name: 'key', type: 'string', isIndexed: true},
        {name: 'value', type: 'string'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
    tableSchema({
      name: 'iap_purchases',
      columns: [
        {name: 'product_id', type: 'string', isIndexed: true},
        {name: 'transaction_id', type: 'string', isIndexed: true},
        {name: 'purchase_date', type: 'number'},
        {name: 'expiry_date', type: 'number', isOptional: true},
        {name: 'is_active', type: 'boolean'},
        {name: 'receipt_data', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
      ],
    }),
  ],
});
