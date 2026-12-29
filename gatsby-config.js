module.exports = {
  siteMetadata: {
    title: `Caz | Projects Portfolio`,
    description: `Caz Projects Portfolio and Fun Stuff`,
    author: `Caz`,
    menuLinks: [
      { name: "about", link: "#about" },
      { name: "tech", link: "#technology" },
      { name: "projects", link: "#project" },
      { name: "contact", link: "#contact" },
    ],
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-transformer-json`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data/`,
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `caz portfolio`,
        short_name: `cazyw`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/favicon-96x96.png`, // This path is relative to the root of the site.
      },
    },
  ],
}
