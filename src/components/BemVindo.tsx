interface Props {
  nome: string;
}

const BemVindo = ({ nome }: Props) => {
  return <h1>Olá, {nome}</h1>;
};

export default BemVindo;