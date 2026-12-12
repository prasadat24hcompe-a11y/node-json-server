
exports.seed = async function (knex) {

    // Remove existing sample users
    await knex("users").del();

    // Insert sample users
    await knex("users").insert([
        {
            name: "Rahul",
            email: "rahul@example.com",
            age: 21
        },
        {
            name: "Priya",
            email: "priya@example.com",
            age: 22
        },
        {
            name: "Amit",
            email: "amit@example.com",
            age: 20
        }
    ]);

};

