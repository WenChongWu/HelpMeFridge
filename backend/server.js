const app = require('./app');

app.listen(process.env.PORTPORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
