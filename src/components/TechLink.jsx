import { Link } from "react-router-dom";

export const techUrl = (name) => `/projects?techno=${encodeURIComponent(name)}`;

const TechLink = ({ name }) => (
  <Link
    to={techUrl(name)}
    className='rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-500 hover:text-white'
  >
    {name}
  </Link>
);

export default TechLink;
