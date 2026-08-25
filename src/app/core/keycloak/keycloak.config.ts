import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'EmployeeTaskRealm',
  clientId: 'employee-task-client',
});

export default keycloak;
