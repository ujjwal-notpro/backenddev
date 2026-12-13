import express from 'express'
const app = express()

app.get('/', (req, res) => {
    res.send("Hello UJJWAL")
})

//get a list of jokes
app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'A joke',
            content: 'Why do programmers prefer dark mode? Because light attracts bugs.'
        },
        {
            id: 2,
            title: 'Another joke',
            content: 'Why did the developer go broke? Because he used up all his cache.'
        },
        {
            id: 3,
            title: 'Third joke',
            content: 'How many programmers does it take to change a light bulb? None, that is a hardware problem.'
        },
        {
            id: 4,
            title: 'Fourth joke',
            content: 'Why do Java developers wear glasses? Because they do not C#.'
        },
        {
            id: 5,
            title: 'Fifth joke',
            content: 'What is a programmer \'s favorite hangout place? Foo Bar.'
        }
    ];
    res.send(jokes);
});


const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server at http://localhost:${port}`)
}
);