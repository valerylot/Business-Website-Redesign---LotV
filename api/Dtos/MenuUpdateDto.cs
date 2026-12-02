using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace api.Dtos
{
    public class MenuUpdateDto
    {
        public string Name { get; set; } = string.Empty;
        public int Category_Id { get; set; }
    }
}