using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.DBModels
{
    public class RolesMaster : BaseEntity
    {
        public int Id { get; set; }
        public string RoleName { get; set; }
        public int HeaderId { get; set; }

    }
}
