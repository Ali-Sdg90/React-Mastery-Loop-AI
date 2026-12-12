const employees = [
    { name: "Ali", department: "Engineering", salary: 6500, active: true },
    { name: "Sara", department: "Design", salary: 5000, active: true },
    { name: "Reza", department: "Engineering", salary: 4000, active: false },
    { name: "Nima", department: "Engineering", salary: 5500, active: true },
    { name: "Mina", department: "Design", salary: 4500, active: true },
    { name: "Amir", department: "Marketing", salary: 3500, active: true },
];

const output = employees.reduce(
    (prev, employee) => {
        const { name, department, salary, active } = employee;

        if (!active) {
            return prev;
        }

        prev.totalActiveEmployees++;

        prev.totalSalary += salary;

        if (!prev.departments[department]) {
            prev.departments[department] = {
                count: 0,
                totalSalary: 0,
                employees: [],
            };
        }

        prev.departments[department].count++;
        prev.departments[department].totalSalary += salary;
        prev.departments[department].employees.push(name);

        if (prev.highestPaidEmployee.salary < salary) {
            prev.highestPaidEmployee.salary = salary;
            prev.highestPaidEmployee.name = name;
        }

        return prev;
    },
    {
        totalActiveEmployees: 0,
        totalSalary: 0,

        departments: {},

        highestPaidEmployee: {
            name: null,
            salary: 0,
        },
    },
);

console.log(output);
