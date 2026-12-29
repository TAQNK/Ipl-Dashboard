export function ResourceState({ loading, error, retry }) {
  if (loading) return <div className="skeleton" role="status" aria-label="Loading data"><i/><i/><i/></div>;
  if (error) return <div className="notice" role="alert">Could not load data from the cricket archive. <button className="text-button" onClick={retry}>Try again</button></div>;
  return null;
}

