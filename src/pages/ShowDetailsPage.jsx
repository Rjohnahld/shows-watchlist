import { useParams } from 'wouter';

export default function ShowDetailsPage() {
  const { id } = useParams();
  return <h1>Show details for ID: {id}</h1>;
}