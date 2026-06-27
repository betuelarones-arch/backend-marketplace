require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');

require('./models/Role');
require('./models/User');
require('./models/Category');
require('./models/Product');

const PORT = process.env.PORT || 3001;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos establecida');

        await sequelize.sync({ alter: false });
        console.log('Modelos sincronizados');

        const Role = require('./models/Role');
        await Promise.all([
            Role.findOrCreate({ where: { name: 'admin' }, defaults: { name: 'admin' } }),
            Role.findOrCreate({ where: { name: 'customer' }, defaults: { name: 'customer' } })
        ]);
        console.log('Roles iniciales asegurados');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

startServer();