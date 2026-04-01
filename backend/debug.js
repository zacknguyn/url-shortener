app.use((req, res, next) => { console.log('Request:', req.method, req.url, 'Body:', req.body); next(); });
