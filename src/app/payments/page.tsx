import { columns, Payment } from './column'
import { DataTable } from './data-table'

const getData = async (): Promise<Payment[]> => {
  return [
    {
      id: 111,
      amount: 25.5,
      username: 8011,
      email: 'carl.j@gmail.com',
      status: 'success'
    },
    {
      id: 112,
      amount: 1200.0,
      username: 8012,
      email: 'lisa.m@corp.net',
      status: 'failed'
    },
    {
      id: 113,
      amount: 7.99,
      username: 8013,
      email: 'mike.r@outlook.com',
      status: 'processing'
    },
    {
      id: 114,
      amount: 99.0,
      username: 8014,
      email: 'sarah.h@yahoo.com',
      status: 'pending'
    },
    {
      id: 115,
      amount: 500.0,
      username: 8015,
      email: 'david.k@testmail.org',
      status: 'success'
    },
    {
      id: 116,
      amount: 1.99,
      username: 8016,
      email: 'anna.l@work.net',
      status: 'failed'
    },
    {
      id: 117,
      amount: 450.75,
      username: 8017,
      email: 'jessica.b@gmail.com',
      status: 'processing'
    },
    {
      id: 118,
      amount: 15.0,
      username: 8018,
      email: 'tom.p@outlook.com',
      status: 'pending'
    },
    {
      id: 119,
      amount: 2500.0,
      username: 8019,
      email: 'karen.w@corp.net',
      status: 'success'
    },
    {
      id: 120,
      amount: 34.5,
      username: 8020,
      email: 'robert.s@yahoo.com',
      status: 'failed'
    },
    {
      id: 121,
      amount: 6.0,
      username: 8021,
      email: 'emily.a@testmail.org',
      status: 'processing'
    },
    {
      id: 122,
      amount: 77.77,
      username: 8022,
      email: 'sam.f@gmail.com',
      status: 'pending'
    },
    {
      id: 123,
      amount: 100.0,
      username: 8023,
      email: 'oliver.g@work.net',
      status: 'success'
    },
    {
      id: 124,
      amount: 0.5,
      username: 8024,
      email: 'chloe.d@outlook.com',
      status: 'failed'
    },
    {
      id: 125,
      amount: 890.99,
      username: 8025,
      email: 'william.h@corp.net',
      status: 'processing'
    },
    {
      id: 126,
      amount: 20.0,
      username: 8026,
      email: 'grace.i@yahoo.com',
      status: 'pending'
    },
    {
      id: 127,
      amount: 15000.0,
      username: 8027,
      email: 'jacob.j@testmail.org',
      status: 'success'
    },
    {
      id: 128,
      amount: 5.99,
      username: 8028,
      email: 'mia.k@gmail.com',
      status: 'failed'
    },
    {
      id: 129,
      amount: 42.0,
      username: 8029,
      email: 'ethan.l@work.net',
      status: 'processing'
    },
    {
      id: 130,
      amount: 175.25,
      username: 8030,
      email: 'sophia.m@outlook.com',
      status: 'pending'
    },
    {
      id: 131,
      amount: 300.0,
      username: 8031,
      email: 'daniel.n@corp.net',
      status: 'success'
    },
    {
      id: 132,
      amount: 88.88,
      username: 8032,
      email: 'ava.o@yahoo.com',
      status: 'failed'
    },
    {
      id: 133,
      amount: 4.0,
      username: 8033,
      email: 'henry.p@testmail.org',
      status: 'processing'
    },
    {
      id: 134,
      amount: 12.34,
      username: 8034,
      email: 'isla.q@gmail.com',
      status: 'pending'
    },
    {
      id: 135,
      amount: 950.5,
      username: 8035,
      email: 'jack.r@work.net',
      status: 'success'
    },
    {
      id: 136,
      amount: 2.0,
      username: 8036,
      email: 'lucy.s@outlook.com',
      status: 'failed'
    },
    {
      id: 137,
      amount: 670.0,
      username: 8037,
      email: 'ben.t@corp.net',
      status: 'processing'
    },
    {
      id: 138,
      amount: 50.0,
      username: 8038,
      email: 'charlotte.u@yahoo.com',
      status: 'pending'
    },
    {
      id: 139,
      amount: 111.11,
      username: 8039,
      email: 'eli.v@testmail.org',
      status: 'success'
    },
    {
      id: 140,
      amount: 10.0,
      username: 8040,
      email: 'freya.w@gmail.com',
      status: 'failed'
    }
  ]
}

export default async function PaymentsPage() {
  const data = await getData()
  return (
    <div className="p-2">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  )
}
