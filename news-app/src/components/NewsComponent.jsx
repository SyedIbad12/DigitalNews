import React, { useEffect, useState, useCallback } from "react";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
import PropTypes from "prop-types";

const NewsComponent = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const pageSize = props.pageSize || 10;

  // ---------------- FETCH FIRST PAGE ----------------
  const updateNews = async () => {
    try {
      setLoading(true);

      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=1&pageSize=${pageSize}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!data.articles) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      setArticles(data.articles);
      setTotalResults(data.totalResults || 0);
      setPage(1);
      setHasMore(true);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
      setHasMore(false);
    }
  };

  // ---------------- FETCH MORE ----------------
  const fetchMoreData = useCallback(async () => {
    if (loading || !hasMore) return;

    const nextPage = page + 1;

    try {
      setLoading(true);

      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${pageSize}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!data.articles || data.articles.length === 0) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      setArticles((prev) => [...prev, ...data.articles]);
      setPage(nextPage);

      if (articles.length + data.articles.length >= totalResults) {
        setHasMore(false);
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
      setHasMore(false);
    }
  }, [page, loading, hasMore, articles.length, totalResults]);

  // ---------------- SCROLL ----------------
  const handleScroll = useCallback(() => {
    if (loading || !hasMore) return;

    const scrollTop = document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.offsetHeight;

    if (windowHeight + scrollTop >= fullHeight - 10) {
      fetchMoreData();
    }
  }, [loading, hasMore, fetchMoreData]);

  // ---------------- USE EFFECT ----------------
  useEffect(() => {
    document.title =
    props.category.charAt(0).toUpperCase() +
    props.category.slice(1) +
    " - DigitalNews";
    updateNews();
  }, [props.category]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  // ---------------- UI ----------------
  return (
    <>
      <center>
        <h1 style={{ margin: "35px 0px", marginTop: "90px" }}>
          DigitalNews - Top{" "}
          {props.category.charAt(0).toUpperCase() + props.category.slice(1)}{" "}
          Headlines
        </h1>
      </center>

      <div className="container">
        <div className="row">
          {articles.map((e, i) => (
            <div className="col-md-4 my-3" key={i}>
              <NewsItems
                title={e?.title || "No Title"}
                description={
                  e?.description
                    ? e.description.slice(0, 88) + "..."
                    : "No Description"
                }
                imageUrl={
                  e?.urlToImage ||
                  "https://s.yimg.com/cv/apiv2/cv/apiv2/social/images/yahoo-finance-default-logo.png"
                }
                newsUrl={e?.url || "#"}
                author={e?.author || "Unknown"}
                publishedAt={
                  e?.publishedAt
                    ? new Date(e.publishedAt).toGMTString()
                    : ""
                }
                source={e?.source?.name || "Unknown"}
              />
            </div>
          ))}
        </div>

        <center>{loading && <Spinner />}</center>
      </div>
    </>
  );
};

// ---------------- PROPS ----------------
NewsComponent.defaultProps = {
  country: "us",
  pageSize: 10,
  category: "general",
};

NewsComponent.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  apiKey: PropTypes.string.isRequired,
};

export default NewsComponent;