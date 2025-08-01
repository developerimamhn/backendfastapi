export default function handler(req, res) {
  const contests = [
    {
      title: "DDP the NEXT+: Young Designer Goods Challenge",
      description: "Using DDP and Seoul character brand IPs to create innovative goods ideas and develop excellent products.",
      host: "Seoul Design Foundation",
      totalPrize: "₩20,000,000",
      participants: "Ongoing",
      duration: "2025-05-09 to 2025-06-15",
      tags: ["Premium", "Joint Prize", "100% Prize", "External Participation"]
    },
    {
      title: "[Startup] QuantEstate Logo + Name Contest",
      description: "We are a platform (SaaS) for institutional investors in the fund market based on data investment analysis.",
      host: "QuantEstate",
      totalPrize: "₩400,000",
      participants: 37,
      duration: "2025-07-25 to 2025-07-31",
      tags: ["Real-time"]
    },
    {
      title: "MyData Co., Ltd. Logo + Signboard Contest",
      description: "A personalized learning platform using big data from MyData 1st lecture.",
      host: "MyData",
      totalPrize: "₩400,000",
      participants: 22,
      duration: "2025-07-24 to 2025-07-30",
      tags: []
    }
  ];

  res.status(200).json(contests);
}
