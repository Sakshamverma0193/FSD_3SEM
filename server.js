import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

// 1. Data (kept in memory, so it resets on restart)
let employees = [
  { id: '1', name: 'Aisha Khan', department: 'HR', salary: 45000 },
  { id: '2', name: 'Rahul Verma', department: 'IT', salary: 60000 },
];
let nextId = 3;

// 2. Schema: what a client is allowed to ask for
const typeDefs = `#graphql
  type Employee {
    id: ID!
    name: String!
    department: String!
    salary: Int!
  }

  type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
  }
  
  type Mutation {
  addEmployee(name: String!, department: String!, salary: Int!): Employee!
  UpdateEmployee(id: ID!, name: String!, department: String!, salary: Int): Employee!
  deleteEmployee(id: ID!): Boolean!
}
`;