export default function handler(req, res) {

if(req.method === "POST"){

const {name,email} = req.body

console.log(name,email)

return res.status(200).json({
message:"Student registered successfully"
})

}

res.status(405).json({message:"Method not allowed"})
}
