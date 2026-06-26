## Decisões principais do projeto

O projeto utiliza **Expo Router** para navegação, aproveitando o sistema baseado em arquivos. Isso facilita a organização das telas (`index`, `novo`, `editar`) e torna a manutenção mais simples.

A listagem de filmes foi feita com **FlatList**, garantindo melhor desempenho na renderização de listas no React Native.

O estado da aplicação é gerenciado com **useState**, suficiente para a complexidade do projeto. O **useFocusEffect** é usado para recarregar os dados sempre que a tela principal volta a ficar em foco.

A navegação entre telas é feita pelo **router do Expo Router**, permitindo passar parâmetros (como o `id`) para edição de filmes.

A persistência de dados foi isolada em um serviço (`storage`), separando regras de negócio da interface e melhorando a organização do código.

O formulário foi implementado como componente reutilizável (**MovieForm**), usado tanto para criação quanto edição, evitando duplicação de código.

Para seleção de gênero foi usado o **Picker**, enquanto o status foi implementado com botões customizados para melhor controle visual.

As validações são feitas manualmente no próprio formulário, garantindo consistência dos dados antes do envio.

Por fim, componentes como **MovieCard** e **Filter** foram separados para manter o código modular e mais fácil de manter.