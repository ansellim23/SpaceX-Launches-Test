import React from 'react';
import './spinner.scss';

function Spinner(small) {
 return (
    <div className="loading" style={{ padding: small ? "10px" : "40px" }}>
      <div className="spinner" />
      <p>{small ? "Loading more..." : "Loading launches..."}</p>
    </div>
  );
}

Spinner.defaultProps = {
  color: null
};

export default Spinner;

