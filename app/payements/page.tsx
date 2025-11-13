import { columns, Payment } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Payment[]> {
    // Fetch data from your API here.
    return [
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com"
    },
    {
        id: "a1b2c3d4",
        amount: 250,
        status: "completed",
        email: "john.doe@example.com"
    },
    {
        id: "e5f6g7h8",
        amount: 75,
        status: "failed",
        email: "jane.smith@example.com"
    },
    {
        id: "i9j0k1l2",
        amount: 300,
        status: "pending",
        email: "alice.wong@example.com"
    },
    {
        id: "m3n4o5p6",
        amount: 50,
        status: "completed",
        email: "bob.jones@example.com"
    },
    {
        id: "q7r8s9t0",
        amount: 180,
        status: "pending",
        email: "carol.brown@example.com"
    },
    {
        id: "u1v2w3x4",
        amount: 90,
        status: "failed",
        email: "david.lee@example.com"
    },
    {
        id: "y5z6a7b8",
        amount: 400,
        status: "completed",
        email: "emma.wilson@example.com"
    },
    {
        id: "c9d0e1f2",
        amount: 120,
        status: "pending",
        email: "frank.moore@example.com"
    },
    {
        id: "g3h4i5j6",
        amount: 200,
        status: "completed",
        email: "grace.taylor@example.com"
    },
    {
        id: "k7l8m9n0",
        amount: 150,
        status: "failed",
        email: "henry.martin@example.com"
    },
    {
        id: "o1p2q3r4",
        amount: 80,
        status: "pending",
        email: "isabella.jackson@example.com"
    },
    {
        id: "s5t6u7v8",
        amount: 350,
        status: "completed",
        email: "james.white@example.com"
    },
    {
        id: "w9x0y1z2",
        amount: 60,
        status: "failed",
        email: "kate.thomas@example.com"
    },
    {
        id: "a3b4c5d6",
        amount: 270,
        status: "pending",
        email: "liam.miller@example.com"
    },
    {
        id: "e7f8g9h0",
        amount: 110,
        status: "completed",
        email: "mia.davis@example.com"
    },
    {
        id: "i1j2k3l4",
        amount: 190,
        status: "failed",
        email: "noah.martin@example.com"
    },
    {
        id: "m5n6o7p8",
        amount: 320,
        status: "pending",
        email: "olivia.roberts@example.com"
    },
    {
        id: "q9r0s1t2",
        amount: 140,
        status: "completed",
        email: "peter.jackson@example.com"
    },
    {
        id: "u3v4w5x6",
        amount: 230,
        status: "pending",
        email: "sophia.thompson@example.com"
    }
]
}

export default async function DemoPage() {
    const data = await getData()

    return (
        <div className="container mx-auto py-10">
            <DataTable columns={columns} data={data} />
        </div>
    )
}