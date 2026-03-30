export const transformGeminiPlanToDB = (geminiPlan, userId) => {
    const startDate = new Date();

    const days = geminiPlan.plan.map((dayItem, index) => {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + index);

        return {
            date,
            tasks: dayItem.tasks.map(task => ({
                subject: task.subject,
                topic: task.topic,
                duration: task.duration * 60,
                status: "pending"
            }))
        };
    });

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + days.length - 1);

    return {
        user: userId,
        startDate,
        endDate,
        days,
        isActive: true
    };
};