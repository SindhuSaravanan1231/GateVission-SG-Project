using GateVision.Domain.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GateVision.Data.Data
{
    public class GateVisionDBContext : DbContext
    {
        public GateVisionDBContext(DbContextOptions<GateVisionDBContext> options) : base(options)
        {
        }
        public GateVisionDBContext() { }

        public virtual DbSet<ActionStatus> ActionStatus { get; set; }
        public virtual DbSet<GanttMaster> GanttMaster { get; set; }
        public virtual DbSet<Gate> Gates { get; set; }
        public virtual DbSet<GateCriteria> GatesCriteria { get; set; }
        public virtual DbSet<MinutesOfMeeting> GatesMinutesOfMeeting { get; set; }
        public virtual DbSet<MomActions> MomActions { get; set; }
        public virtual DbSet<MomGateCriteria> MomGateCriteria { get; set; }
        public virtual DbSet<MOMParticipants> MomParticipants { get; set; }
        public virtual DbSet<MomRisks> MomRisks { get; set; }
        public virtual DbSet<Notification> Notification { get; set; }
        public virtual DbSet<PlantMaster> PlantMaster { get; set; }
        public virtual DbSet<Project> Projects { get; set; }
        public virtual DbSet<ProjectParticipants> ProjectParticipants { get; set; }
        public virtual DbSet<RolesMaster> RolesMaster { get; set; }
        public virtual DbSet<SubTask> SubTasks { get; set; }
        public virtual DbSet<Tasks> Tasks { get; set; }
        public virtual DbSet<Team> Teams { get; set; }
        public virtual DbSet<TeamRoles> TeamRoles { get; set; }
        public virtual DbSet<Template> Templates { get; set; }
        public virtual DbSet<UserMaster> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // ActionStatus
            modelBuilder.Entity<ActionStatus>()
                .HasKey(x => x.Id);

            // GanttMaster
            modelBuilder.Entity<GanttMaster>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<Project>()
                .WithMany()
                .HasForeignKey(x => x.ProjectId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<Template>()
                .WithMany()
                .HasForeignKey(x => x.TemplateId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<Tasks>()
                .WithMany()
                .HasForeignKey(x => x.TaskId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<SubTask>()
                .WithMany()
                .HasForeignKey(x => x.SubTaskId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.UserId);

            modelBuilder.Entity<GanttMaster>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            //TeamRoles
            modelBuilder.Entity<TeamRoles>()
                .HasOne<RolesMaster>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            // Gate
            modelBuilder.Entity<Gate>()
                .HasKey(x => x.Id);

            // GateCriteria
            modelBuilder.Entity<GateCriteria>()
                .HasKey(x => x.Id);

            // MinutesOfMeeting
            modelBuilder.Entity<MinutesOfMeeting>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<MinutesOfMeeting>()
                .HasOne<Template>()
                .WithMany()
                .HasForeignKey(x => x.TemplateId);

            modelBuilder.Entity<MinutesOfMeeting>()
                .HasOne<Project>()
                .WithMany()
                .HasForeignKey(x => x.ProjectId);

            modelBuilder.Entity<MinutesOfMeeting>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<MinutesOfMeeting>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            // MomActions
            modelBuilder.Entity<MomActions>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<MomActions>()
                .HasOne<MinutesOfMeeting>()
                .WithMany()
                .HasForeignKey(x => x.MomId);

            modelBuilder.Entity<MomActions>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<MomActions>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.ResponsibleUser);

            modelBuilder.Entity<MomActions>()
                .HasOne<ActionStatus>()
                .WithMany()
                .HasForeignKey(x => x.Status);

            // MomGateCriteria
            modelBuilder.Entity<MomGateCriteria>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<MomGateCriteria>()
                .HasOne<GateCriteria>()
                .WithMany()
                .HasForeignKey(x => x.CriteriaId);

            modelBuilder.Entity<MomGateCriteria>()
                .HasOne<MinutesOfMeeting>()
                .WithMany()
                .HasForeignKey(x => x.MomId);

            modelBuilder.Entity<MomGateCriteria>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            // MOMParticipants
            modelBuilder.Entity<MOMParticipants>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<MOMParticipants>()
                .HasOne<MinutesOfMeeting>()
                .WithMany()
                .HasForeignKey(x => x.MomId);

            modelBuilder.Entity<MOMParticipants>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.UserId);

            modelBuilder.Entity<MOMParticipants>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            // MomRisks
            modelBuilder.Entity<MomRisks>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<MomRisks>()
                .HasOne<MinutesOfMeeting>()
                .WithMany()
                .HasForeignKey(x => x.MomId);

            modelBuilder.Entity<MomRisks>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<MomRisks>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.OwnerId);

            modelBuilder.Entity<MomRisks>()
                .HasOne<ActionStatus>()
                .WithMany()
                .HasForeignKey(x => x.Status);

            // Notification
            modelBuilder.Entity<Notification>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<Notification>()
                .HasOne<Project>()
                .WithMany()
                .HasForeignKey(x => x.ProjectId);

            modelBuilder.Entity<Notification>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<Notification>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            modelBuilder.Entity<Notification>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.UserId);

            modelBuilder.Entity<Notification>()
                .HasOne<ActionStatus>()
                .WithMany()
                .HasForeignKey(x => x.Status);

            //Projects
            modelBuilder.Entity<Project>()
                .HasOne<PlantMaster>()
                .WithMany() 
                .HasForeignKey(x => x.Id);

            // ProjectParticipants
            modelBuilder.Entity<ProjectParticipants>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<ProjectParticipants>()
                .HasOne<Project>()
                .WithMany()
                .HasForeignKey(x => x.ProjectId);

            modelBuilder.Entity<ProjectParticipants>()
                .HasOne<UserMaster>()
                .WithMany()
                .HasForeignKey(x => x.UserId);

            modelBuilder.Entity<ProjectParticipants>()
                .HasOne<Team>()
                .WithMany()
                .HasForeignKey(x => x.TeamId);

            modelBuilder.Entity<ProjectParticipants>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.RoleId);

            // Tasks
            modelBuilder.Entity<Tasks>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<Tasks>()
                .HasOne<Template>()
                .WithMany()
                .HasForeignKey(x => x.TemplateId);

            modelBuilder.Entity<Tasks>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            // SubTask
            modelBuilder.Entity<SubTask>()
                .HasKey(x => x.Id);

            modelBuilder.Entity<SubTask>()
                .HasOne<Tasks>()
                .WithMany()
                .HasForeignKey(x => x.TaskId);

            modelBuilder.Entity<SubTask>()
                .HasOne<Gate>()
                .WithMany()
                .HasForeignKey(x => x.GateId);

            modelBuilder.Entity<SubTask>()
                .HasOne<TeamRoles>()
                .WithMany()
                .HasForeignKey(x => x.AssignedRoleId);
        }

    }
}
