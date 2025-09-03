const notSchema = require ('../model/notice_schema');
const fetchnotice=(limit)=>{
    return async (req, res, next) => {
        console.log("Fetching notices with limit");
        try {
            const notices = await notSchema
            .find()
            .limit(limit)
            .sort({_id: 1});
            console.log("Notices fetched successfully");
            res.locals.notices = notices;
            next();
            
    }
catch (error) {
        console.error("Error fetching notices:", error);
        res.locals.notices = [];
        next();
}
    };
};  
module.exports = fetchnotice;
        
            