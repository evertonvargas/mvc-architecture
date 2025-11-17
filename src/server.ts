import { app } from './config/express';
import { companyRouter } from './modules/company/routes/company.routes';

const PORT = 3000;

app.use(companyRouter);

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});