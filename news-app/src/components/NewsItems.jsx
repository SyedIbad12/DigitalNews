import React from "react";

const NewsItems = (props) => {
  
    let { title, description, imageUrl, newsUrl, author, publishedAt, source } =
      props;
    return (
      <div className="card">
        <div style={{ display: "flex", justifyContent: "flex-end", position: "absolute", right: "0" }}
        >
        <span className="badge rounded-pill bg-danger">
          {source}
        </span>
        </div>
        <img src={imageUrl}  className="card-img-top" alt="..."  onError={(e)=>{e.target.src="https://s.yimg.com/cv/apiv2/cv/apiv2/social/images/yahoo-finance-default-logo.png";}} />
        <div className="card-body">
          <h5 className="card-title">{title} </h5>
          <p className="card-text">{description}</p>
          <p className="card-text">
            <small className="text-body-secondary">
              By {author} on {publishedAt}
            </small>
          </p>
          <a
            href={newsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-dark"
          >
            Read more
          </a>
        </div>
      </div>
    );
  
}

export default NewsItems;
