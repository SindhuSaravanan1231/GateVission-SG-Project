using GateVision.Data.Data;
using GateVision.Domain.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
 
namespace GateVision.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TemplateController : ControllerBase
    {
        private readonly GateVisionDBContext _context;
 
        public TemplateController(GateVisionDBContext context)
        {
            _context = context;
        }
 
        // Create template with gate and criteria
        [HttpPost("create")]
        public async Task<IActionResult> CreateTemplateWithCriteria([FromBody] TemplateRequest request)
        {
            try
            {
                if (request == null || string.IsNullOrEmpty(request.TemplateName))
                    return BadRequest("Invalid request");
 
                // Create Template
                var template = new Template
                {
                    TemplateName = request.TemplateName,
                    ModuleId = null,
                    IsEnabled = true,
                    CreatedBy = "admin",
                    UpdatedBy = "admin",
                    CreatedOn = DateTime.UtcNow,
                    UpdatedOn = DateTime.UtcNow
                };
 
                await _context.Templates.AddAsync(template);
                await _context.SaveChangesAsync();
 
                // Create Gate
                var gate = new Gate
                {
                    TemplateId = template.Id,
                    GateNumber = request.GateNumber,
                    GateGoal = request.GateGoal,
                    IsEnabled = true,
                    CreatedBy = "admin",
                    UpdatedBy = "admin",
                    CreatedOn = DateTime.UtcNow,
                    UpdatedOn = DateTime.UtcNow
                };
 
                await _context.Gates.AddAsync(gate);
                await _context.SaveChangesAsync();
 
                // Create GateCriteria
                if (request.GateCriterias != null && request.GateCriterias.Any())
                {
                    foreach (var criteria in request.GateCriterias)
                    {
                        var gateCriteria = new GateCriteria
                        {
                            TemplateId = template.Id,
                            GateId = gate.Id,
                            Criterion = criteria.Criterion,
                            Description = criteria.Description,
                            TemplateScope = criteria.TemplateScope,
                            IsEnabled = true,
                            CreatedBy = "admin",
                            UpdatedBy = "admin",
                            CreatedOn = DateTime.UtcNow,
                            UpdatedOn = DateTime.UtcNow
                        };
 
                        await _context.GatesCriteria.AddAsync(gateCriteria);
                    }
 
                    await _context.SaveChangesAsync();
                }
 
                return Ok(new
                {
                    Message = "Template, Gate, and Criteria created successfully",
                    TemplateId = template.Id,
                    GateId = gate.Id
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
 
        // Get template with criteria
        [HttpGet("{templateId}")]
        public async Task<IActionResult> GetTemplateWithCriteria(int templateId)
        {
            try
            {
                var template = await _context.Templates.FindAsync(templateId);
                if (template == null)
                    return NotFound("Template not found");
 
                var criterias = await _context.GatesCriteria
                    .Where(gc => gc.TemplateId == templateId && gc.IsEnabled)
                    .ToListAsync();
 
                return Ok(new
                {
                    Template = template,
                    GateCriterias = criterias
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
 
        // Step 2: Assign Team Roles (Removed Create Team functionality)
        [HttpPost("assign-team-roles")]
        public async Task<IActionResult> AssignTeamRoles([FromBody] List<TeamRoleRequest> roles)
        {
            try
            {
                if (roles == null || !roles.Any())
                    return BadRequest("No team roles provided.");
 
                // Validate that the RoleId exists in the RolesMaster table
                foreach (var role in roles)
                {
                    var roleExists = await _context.RolesMaster
                        .AnyAsync(r => r.Id == role.RoleId);
                    if (!roleExists)
                    {
                        return BadRequest($"RoleId {role.RoleId} does not exist in RolesMaster.");
                    }
                }
 
                // Assign roles directly to the TeamRoles table
                var teamRoles = roles.Select(r => new TeamRoles
                {
                    TemplateId = r.TemplateId,
                    TeamId = r.TeamId,  // Assuming TeamId is already known and exists in the database
                    RoleId = r.RoleId,
                    RoleName = r.RoleName,
                    CreatedBy = "admin",
                    UpdatedBy = "admin",
                    CreatedOn = DateTime.UtcNow,
                    UpdatedOn = DateTime.UtcNow,
                    IsEnabled = true
                });
 
                await _context.TeamRoles.AddRangeAsync(teamRoles);
                await _context.SaveChangesAsync();
 
                return Ok(new { Message = "Team roles assigned successfully." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
 
    // DTOs
 
    public class TemplateRequest
    {
        public required string TemplateName { get; set; }
        public int GateNumber { get; set; }
        public required string GateGoal { get; set; }
        public required List<GateCriteriaRequest> GateCriterias { get; set; }
    }
 
    public class GateCriteriaRequest
    {
        public required string Criterion { get; set; }
        public required string Description { get; set; }
        public required string TemplateScope { get; set; }
    }
 
    public class TeamRoleRequest
    {
        public int TemplateId { get; set; }
        public int TeamId { get; set; }
        public int RoleId { get; set; }
        public required string RoleName { get; set; }
    }
}
 
 
 