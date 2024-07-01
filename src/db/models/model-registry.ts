// Models must be imported here and added to the Models array
// before they can be used in the app. They get associated with
// the Sequelize instance on its creation.
import Admin from '@db/models/Admin.ts';

const ModelRegistry = [Admin];

export default ModelRegistry;
