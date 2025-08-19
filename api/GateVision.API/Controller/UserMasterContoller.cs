using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GateVision.Domain.Models;
using GateVision.Data.Data;
 
namespace GateVision.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserMasterController : ControllerBase
    {
        private readonly GateVisionDBContext _context;
 
        public UserMasterController(GateVisionDBContext context)
        {
            _context = context;
        }
 
        // GET: api/UserMaster
        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            // Retrieve all users from the database
            var users = await _context.Users.ToListAsync();
            return Ok(users);
        }
 
        // POST: api/UserMaster
        [HttpPost]
        public async Task<IActionResult> AddUser([FromBody] UserMaster user)
        {
            if (user == null)
            {
                return BadRequest("User data is null.");
            }
 
            // Optional: You can add validation logic for user data, such as ensuring the Email is valid.
            if (string.IsNullOrEmpty(user.FirstName) || string.IsNullOrEmpty(user.LastName) || string.IsNullOrEmpty(user.Email))
            {
                return BadRequest("First name, last name, and email are required.");
            }
 
            user.CreatedBy = "System";
            user.UpdatedBy = "System";  
 
            // Add the user to the database
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
 
            // Return the newly created user with a 201 Created status
            return CreatedAtAction(nameof(GetUsers), new { id = user.Id }, user);
        }
    }
}
 
 