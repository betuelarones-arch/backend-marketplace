const bcrypt = require('bcrypt');
const sequelize = require('./src/config/database');
const Role = require('./src/models/Role');
const User = require('./src/models/User');

const seed = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conectado a la BD');

        await sequelize.sync({ alter: true });

        const [adminRole] = await Role.findOrCreate({ where: { name: 'admin' }, defaults: { name: 'admin' } });
        const [customerRole] = await Role.findOrCreate({ where: { name: 'customer' }, defaults: { name: 'customer' } });

        const password = await bcrypt.hash('123456', 10);

        const users = [
            { email: 'admin@marketplace.com', password, roleId: adminRole.id },
            { email: 'customer@marketplace.com', password, roleId: customerRole.id },
        ];

        for (const u of users) {
            await User.findOrCreate({ where: { email: u.email }, defaults: u });
        }

        console.log('\n=== CREDENCIALES ===');
        console.log(' Admin   → admin@marketplace.com / 123456');
        console.log(' Customer → customer@marketplace.com / 123456');
        console.log('====================\n');

        await sequelize.close();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

seed();
