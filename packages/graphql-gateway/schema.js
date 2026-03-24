const { gql } = require("apollo-server-express");

const typeDefs = gql`
    type Query {
        hello(name: String): String
        products: [Product]
        product(code: String!): Product
    }

    type Product {
        code: String
        name: String
        image: String
        price: Float
    }

    type User {
        username: String
        lastLoggedIn: String
    }

    type Session {
        token: String
        user: User
    }

    type Mutation {
        login(username: String!, password: String!): Session
    }
`;

module.exports = { typeDefs };