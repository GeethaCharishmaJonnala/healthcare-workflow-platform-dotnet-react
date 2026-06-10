using Microsoft.AspNetCore.Mvc;
using Healthcare.Api.Models;

namespace Healthcare.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    private static List<Patient> patients = new()
{
    new Patient { Id = 1, Name = "John Doe", Condition = "Diabetes" },
    new Patient { Id = 2, Name = "Jane Smith", Condition = "Asthma" }
};
    private static int id = 3;

    [HttpGet]
    public IActionResult GetAll() => Ok(patients);

    [HttpPost]
    public IActionResult Create(Patient p)
    {
        p.Id = id++;
        patients.Add(p);
        return Ok(p);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Patient updated)
    {
        var p = patients.FirstOrDefault(x => x.Id == id);
        if (p == null) return NotFound();

        p.Name = updated.Name;
        p.Condition = updated.Condition;

        return Ok(p);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var p = patients.FirstOrDefault(x => x.Id == id);
        if (p == null) return NotFound();

        patients.Remove(p);
        return Ok();
    }
}