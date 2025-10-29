import React, { Component } from "react";

import { Newsitem } from "./Newsitem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: "us",
    pageSize: 8,
    category: "general",
  };
  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor() {
    super();
    console.log("hello i am a constructor from news component");
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
    };
  }
  async componentDidMount() {
    // console.log("DOm");
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=0bca0823eb334cc78777052dfcb42ec5&page=1&pageSize=${this.props.pageSize}`;

    // this.setState({ loading: true });
    // let data = await fetch(url);
    // let perseData = await data.json();
    // this.setState({
    //   articles: perseData.articles,
    //   totalResults: perseData.totalResults,
    //   loading: false,
    // // });
    //  this.updateNews()
    this.fetchMoreData();
    this.updateNews();
  }
  async updateNews() {
    this.props.setProgress(0);

    console.log("DOm");
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.Apikey}5&page=${this.state.page}&pageSize=${this.props.pageSize}`;

    this.setState({ loading: true });
    let data = await fetch(url);
    let perseData = await data.json();
    this.setState({
      articles: this.state.articles.concat(perseData.articles),
      totalResults: perseData.totalResults,
      loading: false,
    });
    this.props.setProgress(100);
  }

  handPrevClick = async () => {
    // console.log("Previous");

    // let url = `https://newsapi.org/v2/top-headlines?country=${
    //   this.props.country
    // }&category=${this.props.category}&apiKey=0bca0823eb334cc78777052dfcb42ec5&page=${
    //   this.state.page - 1
    // }&pageSize=${this.props.pageSize}`;

    // this.setState({ loading: true });
    // let data = await fetch(url);
    // let perseData = await data.json();
    // this.setState({ articles: perseData.articles });

    // this.setState({
    //   page: this.state.page - 1,
    //   loading: false,
    // });

    this.setState({ page: this.state.page - 1 });
    this.updateNews();
  };
  fetchMoreData = async () => {
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  };
  handNextClik = async () => {
    // console.log("Next");

    // // calculate total pages
    // const totalPages = Math.ceil(this.state.totalResults / this.props.pageSize);

    // if (this.state.page < totalPages) {
    //   let url = `https://newsapi.org/v2/top-headlines?country=${
    //     this.props.country
    //   }&category=${this.props.category}&apiKey=0bca0823eb334cc78777052dfcb42ec5&page=${
    //     this.state.page + 1
    //   }&pageSize=${this.props.pageSize}`;

    //   this.setState({ loading: true });
    //   let data = await fetch(url);
    //   let parseData = await data.json();

    //   this.setState({
    //     articles: parseData.articles,
    //     page: this.state.page + 1,
    //     loading: false,
    //   });
    // }
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  };

  render() {
    console.log("render");
    return (
      <div className="container my-3">
        <h2 className="text-center" style={{ margin: "40px" }}>
          NewsMonkey + Top Header
        </h2>

        {/* {this.state.loading && <Spinner />} */}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length < this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {!this.state.loading &&
                this.state.articles.map((element) => {
                  return (
                    <div className="col-md-4" key={element.url}>
                      <Newsitem
                        title={element.title ? element.title.slice(0, 50) : ""}
                        description={
                          element.description
                            ? element.description.slice(0, 50)
                            : ""
                        }
                        imageUrl={element.urlToImage}
                        newsUrl={element.url}
                        author={element.author}
                        date={element.publishedAt}
                        source={element.source.name}
                      />
                    </div>
                  );
                })}
            </div>
          </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between">
          <button
            disabled={this.state.page <= 1}
            onClick={this.handPrevClick}
            type="button"
            className="btn btn-dark"
          >
            &larr; Previous
          </button>
          <button
            disabled={
              this.state.page >=
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            onClick={this.handNextClik}
            type="button"
            className="btn btn-dark"
          >
            Next &rarr;
          </button>
        </div> */}
      </div>
    );
  }
}

export default News;
