import Image from 'next/image'
import { Card, CardContent, CardFooter, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

const popularContent = [
  {
    id: 1,
    title: 'Getting Started with React',
    badge: 'Tutorial',
    image:
      'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 12400
  },
  {
    id: 2,
    title: 'CSS Grid vs Flexbox',
    badge: 'Guide',
    image:
      'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 9800
  },
  {
    id: 3,
    title: 'JavaScript Best Practices 2024',
    badge: 'Tips',
    image:
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 15600
  },
  {
    id: 4,
    title: 'Responsive Design Made Easy',
    badge: 'Tutorial',
    image:
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 11300
  },
  {
    id: 5,
    title: 'Understanding APIs in Depth',
    badge: 'Guide',
    image:
      'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 8700
  }
]
const latestTransactions = [
  {
    id: 1,
    title: 'Subscription Renewal',
    badge: 'Michael Johnson',
    image:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 1300
  },
  {
    id: 2,
    title: 'Payment for Services',
    badge: 'Lily Adams',
    image:
      'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 2500
  },
  {
    id: 3,
    title: 'Subscription Renewal',
    badge: 'Sam Brown',
    image:
      'https://images.pexels.com/photos/1680175/pexels-photo-1680175.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 1400
  },
  {
    id: 4,
    title: 'Monthly Membership Fee',
    badge: 'Emma Wilson',
    image:
      'https://images.pexels.com/photos/1587097/pexels-photo-1587097.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 1800
  },
  {
    id: 5,
    title: 'One-Time Donation',
    badge: 'James Carter',
    image:
      'https://images.pexels.com/photos/1407105/pexels-photo-1407105.jpeg?auto=compress&cs=tinysrgb&w=400',
    count: 500
  }
]
export default function CardList({ title }: { title: string }) {
  const list = title === 'Popular Content' ? popularContent : latestTransactions
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center justify-between gap-4 p-4"
          >
            <div className="w-12 h-12 rounded-sm relative overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="p-0 flex-1">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
              <Badge variant="secondary">{item.badge}</Badge>
            </CardContent>
            <CardFooter className="p-0">{item.count / 1000}K</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
