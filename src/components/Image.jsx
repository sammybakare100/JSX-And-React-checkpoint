import { product } from "../product";

const Image = () => <img src={product.image} alt={product.name} className="rounded w-40 h-40" />;
export default Image;
