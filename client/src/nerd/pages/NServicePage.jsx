import { useParams } from 'react-router-dom';
import { solutionBySlug } from '../data/solutions.mjs';
import { Solution } from '../components/Offer';
import ServiceDetailPage from './ServiceDetailPage';
export default function ServiceRoute(){
  const {slug}=useParams();
  return Object.hasOwn(solutionBySlug,slug)?<Solution item={solutionBySlug[slug]}/>:<ServiceDetailPage/>;
}
