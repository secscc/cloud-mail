import r2Service from '../service/r2-service';
import app from '../hono/hono';

app.get('/oss/*', async (c) => {
	const key = c.req.path.split('/oss/')[1];
	const obj = await r2Service.getObj(c, key);

	if (!obj) {
		return c.notFound();
	}

	if (obj instanceof Response) {
		return obj;
	}

	const headers = {
		'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream',
	};
	if (obj.httpMetadata?.contentDisposition) {
		headers['Content-Disposition'] = obj.httpMetadata.contentDisposition;
	}
	return new Response(obj.body, { headers });
});


