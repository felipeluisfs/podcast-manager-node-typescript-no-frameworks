# Podcast Manager

### Descrição
Um app ao estilo Netflix, onde é possível centralizar diferentes podcasts separados por categoria de conteúdo.

### Domínio
Podcasts em vídeo

### Features
- Listar os episódios de podcasts em sessões de categorias.
 - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast.

## Como

### Feature:
- Listar os episódios de podcasts em sessões de categorias

### Como vou implementar:
Vou retornar em uma API REST(json) o nome do podcast, nome do episódio, imagem de capa, link, categoria.

GET: retorna lista de episódios baseado em um parâmetro enviado pelo cliente -> nome do podcast

response:
```js
[
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "4Ps9Zi-qxrQ",
        cover: "https://i.ytimg.com/vi/4Ps9Zi-qxrQ/hqdefault.jpg?v=69385b4f&sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLBvtW82GdHNfHE_ca9Y1Z8SQvs1_w",
        link: "https://www.youtube.com/watch?v=4Ps9Zi-qxrQ",
        category: ["saúde", "fitness"]
    },
    {
        podcastName: "flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "8nWGZ7u-LrA",
        cover: "https://i.ytimg.com/vi/8nWGZ7u-LrA/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAJtRSDdVB2IZlEssmoYgruDTidEA",
        link: "https://www.youtube.com/watch?v=8nWGZ7u-LrA",
        category: ["esporte", "corrida"]
    }
]
```