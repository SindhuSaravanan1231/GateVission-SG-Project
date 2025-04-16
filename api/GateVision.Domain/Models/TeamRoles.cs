using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Domain.Models
{
    public class TeamRoles : BaseEntity
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public int TeamId { get; set; }
        public int RoleId { get; set; }
        public string RoleName { get; set; }
    }
}
