import express from 'express';

const app = express();

interface Joke {
  id: number;
  content: string;
  author: string;
  likes: number;
}

let lastJokeId = 1;

const jokes: Joke[] = [
  {
    id: lastJokeId,
    content: 'Why graveyards are overcrowded? Because people are just dying to get in.',
    author: 'Karol Strasburger',
    likes: 5,
  },
  {
    id: 2,
    content: 'Why did the scarecrow win an award? He was outstanding in his field!',
    author: 'Joke Master',
    likes: 8,
  },
  {
    id: 3,
    content: 'What do you call a cow with no legs? Ground beef.',
    author: 'Comedy King',
    likes: 3,
  },
];

app.use(express.json());

// returns all jokes
app.get('/jokes', (request, response) => {
  console.log('GET /jokes route hit');
  response.send(jokes);
});

// returns a joke with a given id
app.get('/jokes/:jokeId', (request, response) => {
  const jokeId = Number(request.params.jokeId);
  
  const matchingJoke = jokes.find((joke) => joke.id === jokeId);

  if (!matchingJoke) {
    response.status(404).send({
      message: 'No joke found with this id',
    });
  } else {
    response.send(matchingJoke);
  }

});

// creates a new joke
app.post('/jokes', (request, response) => {
  const { content, author } = request.body;
  
  lastJokeId = lastJokeId + 1;
  
  const newJoke: Joke = {
    id: lastJokeId,
    content,
    author,
    likes: 0,
  };
  
  jokes.push(newJoke);
  response.send(newJoke);
});

// increases the number of likes by 1
app.post('/jokes/:jokeId/like', (request, response) => {
  const jokeId = Number(request.params.jokeId);
  const matchingJoke = jokes.find((joke) => joke.id === jokeId);
  
  if (!matchingJoke) {
    response.status(404).send({
      message: 'No joke found with this id',
    });
  } else {
    matchingJoke.likes += 1;
    response.send(matchingJoke);
  }
});

// decreases the number of likes by 1
app.post('/jokes/:jokeId/dislike', (request, response) => {
  const jokeId = Number(request.params.jokeId);
  const matchingJoke = jokes.find((joke) => joke.id === jokeId);
  
  if (!matchingJoke) {
    response.status(404).send({
      message: 'No joke found with this id',
    });
  } else {
    matchingJoke.likes = Math.max(0, matchingJoke.likes - 1);
    response.send(matchingJoke);
  }
});

// modifies an existing joke
app.put('/jokes/:jokeId', (request, response) => {
  const jokeId = Number(request.params.jokeId);

  const matchingJoke = jokes.find((joke) => joke.id === jokeId);

  if (!matchingJoke) {
    response.status(404).send({
      message: 'No article found with this id',
    });
  } else {
    matchingJoke.content = request.body.content;
    matchingJoke.author = request.body.author;
    matchingJoke.likes = request.body.likes;

    response.send(matchingJoke);
  }
});

// deletes a joke
app.delete('/jokes/:jokeId', (request, response) => {
  const jokeId = Number(request.params.jokeId);
  const matchingJoke = jokes.findIndex((joke) => joke.id === jokeId);
  
  if (matchingJoke === -1) {
    response.status(404).json({ error: 'Joke not found' });
  } else {
    jokes.splice(matchingJoke, 1);
    response.status(204).send();
  }

});

// returns a random joke
app.get('/random-joke', (request, response) => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  response.send(jokes[randomIndex]);
});

// returns top 5 most liked jokes
app.get('/top-jokes', (request, response) => {
  const topJokes = [...jokes].sort((a, b) => b.likes - a.likes).slice(0, 5);
  
  response.send(topJokes);
});

app.listen(6001, () => {
  console.log('Jokes API Server started on port 6001');
});
