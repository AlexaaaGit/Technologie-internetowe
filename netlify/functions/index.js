exports.handler = async function(event, context) {
    const now = new Date();
    const isoDate = now.toISOString().split('.')[0] + '+00:00';

    const html = `
<html>
<head>
<title>Rozwiązanie zadania PZC 2.1</title>
</head>
<body>
${isoDate}
</body>
</html>`;

    return {
        statusCode: 200,
        headers: {
            "Content-Type": "text/html"
        },
        body: html
    };
};