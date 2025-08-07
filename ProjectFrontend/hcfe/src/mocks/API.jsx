const LOGIN_URL = "http://localhost:9090/Authentication";
const COMPANY_URL = "http://localhost:9090/Company";
const EMPLOYEE_URL = "http://localhost:9090/Employee";
const HOSPITAL_URL = "http://localhost:9090/HospitalAdmin";
const INSURANCE_URL = "http://localhost:9090/InsuranceAgency";

export const AUTH_ENDPOINTS = {
    LOGIN : `${LOGIN_URL}`
};

export const USER_ENDPOINTS = {
    COMPANY : `${COMPANY_URL}`,
    EMPLOYEE : `${EMPLOYEE_URL}`,
    HOSPITAL : `${HOSPITAL_URL}`,
    INSURANCE : `${INSURANCE_URL}`,
};
