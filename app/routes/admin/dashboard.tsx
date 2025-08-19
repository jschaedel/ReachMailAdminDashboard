import { Header, StatsCard, TripCard } from "Components";
import { dashboardStats, user, allTrips, users } from "~/constants";

const { totalAccounts, usersJoined, totalMailings, mailingsCreated, smtpVolume} = dashboardStats

const Dashboard = () => {
    
    
    return (
        <main className="dashboard wrapper">
            <Header
                title={`Welcome ${user?.name ?? 'Guest'} 👋`}
                description="Track activity, trends and popular destinations in real time"
            />

            <section className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    <StatsCard
                        headerTitle="Total Accounts"
                        total={totalAccounts}
                        currentMonthCount={usersJoined.currentMonth}
                        lastMonthCount={usersJoined.lastMonth}
                    />
                    <StatsCard
                        headerTitle="Total Mailings"
                        total={totalMailings}
                        currentMonthCount={mailingsCreated.currentMonth}
                        lastMonthCount={mailingsCreated.lastMonth}
                    />
                    <StatsCard
                        headerTitle="SMTP Volume"
                        total={smtpVolume.total}
                        currentMonthCount={smtpVolume.currentMonth}
                        lastMonthCount={smtpVolume.lastMonth}
                    />
                </div>
            </section>
            
            <section className="container">
                <h1 className="text-xl font-semibold">Created Trips</h1>

                <div className="trip-grid">
                    {allTrips.slice(0, 4).map(({id, name, imageUrls, itinerary, tags, estimatedPrice }) => (
                        <TripCard 
                            key={id}
                            id={id.toString()}
                            name={name}
                            imageUrl={imageUrls[0]}
                            location={itinerary?.[0]?.location ?? ''}
                            tags={tags}
                            price={estimatedPrice}
                        />
                    ))}
                </div>
            </section>
            
        </main>
    )
}

export default Dashboard;