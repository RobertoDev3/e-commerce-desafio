export type Category = 'vestuario' | 'acessorios' | 'perifericos' | 'papelaria';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
};

export const categories: {
  id: Category;
  label: string;
  description: string;
}[] = [
  {
    id: 'vestuario',
    label: 'Vestuário',
    description: 'Camisetas, bonés e peças para o dia a dia',
  },
  {
    id: 'acessorios',
    label: 'Acessórios',
    description: 'Canecas, mochilas e itens que vão com você',
  },
  {
    id: 'perifericos',
    label: 'Periféricos',
    description: 'Teclado, mouse e o que deixa o setup completo',
  },
  {
    id: 'papelaria',
    label: 'Papelaria',
    description: 'Cadernos, livros e adesivos para colecionar',
  },
];

export const categoryLabel: Record<Category, string> = {
  vestuario: 'Vestuário',
  acessorios: 'Acessórios',
  perifericos: 'Periféricos',
  papelaria: 'Papelaria',
};

export function isCategory(value: unknown): value is Category {
  return (
    typeof value === 'string' && categories.some(item => item.id === value)
  );
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Camiseta Dev',
    price: 7990,
    category: 'vestuario',
    image: '/products/camiseta-dev.webp',
    description: 'Algodão penteado, gola careca e caimento confortável.',
  },
  {
    id: 'p2',
    name: 'Caneca React',
    price: 4990,
    category: 'acessorios',
    image: '/products/caneca-react.webp',
    description: 'Cerâmica de 325 ml com interior azul para o café do deploy.',
  },
  {
    id: 'p3',
    name: 'Adesivo Next',
    price: 990,
    category: 'papelaria',
    image: '/products/adesivo-next.webp',
    description: 'Cartela de adesivos em vinil para notebook e caderno.',
  },
  {
    id: 'p4',
    name: 'Boné Tailwind',
    price: 6990,
    category: 'vestuario',
    image: '/products/bone-tailwind.webp',
    description: 'Aba curva, ajuste traseiro e tecido leve em azul.',
  },
  {
    id: 'p5',
    name: 'Mochila JS',
    price: 12990,
    category: 'acessorios',
    image: '/products/mochila-js.webp',
    description: 'Compartimento acolchoado para notebook de até 15,6".',
  },
  {
    id: 'p6',
    name: 'Sticker Git',
    price: 290,
    category: 'papelaria',
    image: '/products/sticker-git.webp',
    description:
      'Adesivo avulso resistente à água, ideal para merge conflicts.',
  },
  {
    id: 'p7',
    name: 'Livro Desenvolvimento',
    price: 4590,
    category: 'papelaria',
    image: '/products/livro-desenvolvimento.webp',
    description: 'Boas práticas de código explicadas sem enrolação.',
  },
  {
    id: 'p8',
    name: 'Capa para Celular',
    price: 3990,
    category: 'acessorios',
    image: '/products/capa-para-celular.webp',
    description: 'Proteção fosca com bordas reforçadas contra quedas.',
  },
  {
    id: 'p9',
    name: 'Mouse Gamer',
    price: 8990,
    category: 'perifericos',
    image: '/products/mouse-gamer.webp',
    description: 'Sensor preciso, formato ergonômico e cliques silenciosos.',
  },
  {
    id: 'p10',
    name: 'Teclado Mecânico',
    price: 14990,
    category: 'perifericos',
    image: '/products/teclado-mecanico.webp',
    description: 'Switches táteis e iluminação azul em cada tecla.',
  },
  {
    id: 'p11',
    name: 'Copo Térmico',
    price: 2590,
    category: 'acessorios',
    image: '/products/copo-termico.webp',
    description: 'Aço inox de parede dupla: mantém a bebida quente por horas.',
  },
  {
    id: 'p12',
    name: 'Mousepad XL',
    price: 1990,
    category: 'perifericos',
    image: '/products/mousepad-xl.webp',
    description:
      'Superfície ampla para teclado e mouse, com base antiderrapante.',
  },
  {
    id: 'p13',
    name: 'Cachecol Dev',
    price: 3590,
    category: 'vestuario',
    image: '/products/cachecol-dev.webp',
    description: 'Tricô macio para as noites de plantão no inverno.',
  },
  {
    id: 'p14',
    name: 'Adesivo CSS',
    price: 490,
    category: 'papelaria',
    image: '/products/adesivo-css.webp',
    description: 'Kit de adesivos sorridentes para quando o layout funciona.',
  },
  {
    id: 'p15',
    name: 'Bolsa Tiracolo',
    price: 7490,
    category: 'vestuario',
    image: '/products/bolsa-tiracolo.webp',
    description: 'Couro sintético com alça regulável e bolso para tablet.',
  },
  {
    id: 'p16',
    name: 'Chaveiro Dev',
    price: 690,
    category: 'acessorios',
    image: '/products/chaveiro-dev.webp',
    description:
      'Argola resistente com tag colorida para não perder as chaves.',
  },
  {
    id: 'p17',
    name: 'Fone Bluetooth',
    price: 9990,
    category: 'perifericos',
    image: '/products/fone-bluetooth.webp',
    description: 'Som limpo, almofadas macias e bateria para o dia todo.',
  },
  {
    id: 'p18',
    name: 'Caderno Dev',
    price: 1890,
    category: 'papelaria',
    image: '/products/caderno-dev.webp',
    description: 'Folhas pontilhadas para rascunhar diagramas e ideias.',
  },
  {
    id: 'p19',
    name: 'Suporte Notebook',
    price: 3290,
    category: 'perifericos',
    image: '/products/suporte-notebook.webp',
    description: 'Eleva a tela na altura dos olhos e melhora a postura.',
  },
  {
    id: 'p20',
    name: 'Luminária LED',
    price: 5590,
    category: 'perifericos',
    image: '/products/luminaria-led.webp',
    description: 'Haste articulada e luz regulável para a mesa de trabalho.',
  },
];

export function getProduct(id: string) {
  return products.find(product => product.id === id);
}
