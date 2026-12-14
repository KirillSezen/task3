const http = require('http');

const ROUTE_PATH = '/kirill_sezen_mail_ru';
const PORT = process.env.PORT || 3000;

function parseNaturalNumber(str) {
  if (typeof str !== 'string' || !/^[1-9]\d*$/.test(str)) {
    return null;
  }
  return BigInt(str);
}

function gcd(a, b) {
  while (b !== 0n) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname.replace(/\/$/, '') === ROUTE_PATH) {
    const xParam = url.searchParams.get('x');
    const yParam = url.searchParams.get('y');

    const x = parseNaturalNumber(xParam);
    const y = parseNaturalNumber(yParam);

    if (x === null || y === null) {
      res.statusCode = 200;
      res.end('NaN');
      return;
    }

    const result = lcm(x, y);
    res.statusCode = 200;
    res.end(result.toString());
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
