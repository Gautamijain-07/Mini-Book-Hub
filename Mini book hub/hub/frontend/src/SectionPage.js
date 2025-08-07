import React from 'react';
import { useParams } from 'react-router-dom';

function SectionPage() {
  const { type } = useParams();

  return (
    <div className="form-container">
      <h2>{type.charAt(0).toUpperCase() + type.slice(1)} Books</h2>
      <p>This page will display all {type} books here.</p>
    </div>
  );
}

export default SectionPage;