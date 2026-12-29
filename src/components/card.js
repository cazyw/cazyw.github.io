import React from "react"
import PropTypes from "prop-types"
import githubIcon from "../images/github-logo-128.png"
import demoIcon from "../images/demo-128.png"
import "./layout.css"

const Card = ({
  imageSrc,
  imageAlt,
  projectName,
  projectDescription,
  projectGithub,
  projectDemo,
}) => (
  <div className="card">
    <div className={"card-front"}>
      <img
        className="home-card-image"
        src={imageSrc}
        loading="lazy"
        alt={imageAlt}
        loading="lazy"
      />
    </div>
    <div className={"card-back"}>
      <div className="project-box-text">
        <div className="project-name">{projectName}</div>
        <div className="project-description">{projectDescription}</div>
        <div className="project-icons">
          <div className="project-icon">
            <a href={projectGithub} target="_blank" rel="noopener external">
              <img
                className="project-link-icon"
                src={githubIcon}
                alt="Github Icon"
                loading="lazy"
              />
            </a>
          </div>
          <div className="project-icon">
            <a href={projectDemo} target="_blank" rel="noopener external">
              <img
                className="project-link-icon"
                src={demoIcon}
                alt="Demo Icon"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
)

Card.defaultProps = {}

Card.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string.isRequired,
  projectName: PropTypes.string.isRequired,
  projectDescription: PropTypes.string.isRequired,
}

export default Card
