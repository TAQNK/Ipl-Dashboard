package com.tanishqpal.ipl_dashboard.repository;

import org.springframework.data.repository.CrudRepository;

import com.tanishqpal.ipl_dashboard.model.Team;
// repository mainataine by JPA it will in runtime will have the data populated by jpa from the database
public interface TeamRepository extends  CrudRepository<Team , Long>{

    Team findByTeamName (String teamName);
}
