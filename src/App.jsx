import React, { Component } from "react";
import Navbar from "./component/Navbar";
import News from "./component/News";
import LoadingBar from "react-top-loading-bar";
import { Routes, Route } from "react-router-dom";

export default class App extends Component {
  pageSize = 5;
  Apikey = process.env.REACT_APP_NEWS_API;

  state = {
    progress: 0,
  };

  setProgress = (progress) => {
    this.setState({ progress: progress });
  };

  render() {
    return (
      <div>
        <LoadingBar color="#f11946" progress={this.state.progress} height={3} />

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="general"
                pageSize={this.pageSize}
                country="us"
                category="general"
              />
            }
          />
          <Route
            path="/business"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="business"
                pageSize={this.pageSize}
                country="us"
                category="business"
              />
            }
          />
          <Route
            path="/entertainment"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="entertainment"
                pageSize={this.pageSize}
                country="us"
                category="entertainment"
              />
            }
          />
          <Route
            path="/health"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="health"
                pageSize={this.pageSize}
                country="us"
                category="health"
              />
            }
          />
          <Route
            path="/science"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="science"
                pageSize={this.pageSize}
                country="us"
                category="science"
              />
            }
          />
          <Route
            path="/sports"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="sports"
                pageSize={this.pageSize}
                country="us"
                category="sports"
              />
            }
          />
          <Route
            path="/technology"
            element={
              <News
                Apikey={this.Apikey}
                setProgress={this.setProgress}
                key="technology"
                pageSize={this.pageSize}
                country="us"
                category="technology"
              />
            }
          />
        </Routes>
      </div>
    );
  }
}
